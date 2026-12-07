import { contactSchema } from '@/schemas/contact';

// Module test for the validation schema. First draft generated with AI, then
// read and corrected: the generated version asserted on z.ZodError.errors,
// which this version of Zod does not expose, and it missed the trimming cases.

const valid = {
	name: 'Ada Lovelace',
	email: 'ada@example.com',
	subject: 'Trail question',
	message: 'Is the lower loop open after heavy rain?',
};

const parse = (overrides: Partial<typeof valid>) => contactSchema.safeParse({ ...valid, ...overrides });

const messageFor = (overrides: Partial<typeof valid>, field: keyof typeof valid) => {
	const result = parse(overrides);
	expect(result.success, 'expected the value to be rejected').to.equal(false);
	if (result.success) return '';
	return result.error.issues.find((issue) => issue.path[0] === field)?.message ?? '';
};

describe('contactSchema', () => {
	it('accepts a well formed message', () => {
		expect(parse({}).success).to.equal(true);
	});

	describe('character limits', () => {
		const limits = [
			{ field: 'name' as const, max: 100, message: 'Use 100 characters or fewer.' },
			{ field: 'subject' as const, max: 120, message: 'Use 120 characters or fewer.' },
			{ field: 'message' as const, max: 2000, message: 'Use 2,000 characters or fewer.' },
		];

		limits.forEach(({ field, max, message }) => {
			it(`accepts ${field} at exactly ${max} characters`, () => {
				expect(parse({ [field]: 'x'.repeat(max) }).success).to.equal(true);
			});

			it(`rejects ${field} at ${max + 1} characters`, () => {
				expect(messageFor({ [field]: 'x'.repeat(max + 1) }, field)).to.equal(message);
			});
		});

		it('accepts an email address at exactly 254 characters', () => {
			const local = 'a'.repeat(254 - '@example.com'.length);
			expect(parse({ email: `${local}@example.com` }).success).to.equal(true);
		});

		it('rejects an email address at 255 characters', () => {
			const local = 'a'.repeat(255 - '@example.com'.length);
			expect(messageFor({ email: `${local}@example.com` }, 'email')).to.equal('Use 254 characters or fewer.');
		});
	});

	describe('required values', () => {
		it('rejects an empty name', () => {
			expect(messageFor({ name: '' }, 'name')).to.equal('Enter your name.');
		});

		it('rejects an empty subject', () => {
			expect(messageFor({ subject: '' }, 'subject')).to.equal('Enter a subject.');
		});

		it('rejects a message under 10 characters', () => {
			expect(messageFor({ message: 'too short' }, 'message')).to.equal('Enter at least 10 characters.');
		});

		it('accepts a message at exactly 10 characters', () => {
			expect(parse({ message: '1234567890' }).success).to.equal(true);
		});
	});

	describe('trimming', () => {
		it('trims surrounding whitespace before judging the length', () => {
			expect(messageFor({ name: '   ' }, 'name')).to.equal('Enter your name.');
			expect(messageFor({ message: `  ${'x'.repeat(9)}  ` }, 'message')).to.equal('Enter at least 10 characters.');
		});

		it('trims surrounding whitespace out of the parsed values', () => {
			const result = parse({ name: '  Ada Lovelace  ' });
			expect(result.success).to.equal(true);
			if (result.success) expect(result.data.name).to.equal('Ada Lovelace');
		});

		it('accepts a value that only fits once it is trimmed', () => {
			expect(parse({ subject: `  ${'x'.repeat(120)}  ` }).success).to.equal(true);
		});
	});

	describe('email format', () => {
		['ada', 'ada@', '@example.com', 'ada@@example.com', 'ada example@test.com'].forEach((address) => {
			it(`rejects ${JSON.stringify(address)}`, () => {
				expect(messageFor({ email: address }, 'email')).to.equal('Enter a valid email address.');
			});
		});
	});

	it('rejects a missing field rather than treating it as empty', () => {
		const { name, ...withoutName } = valid;
		expect(name).to.be.a('string');
		expect(contactSchema.safeParse(withoutName).success).to.equal(false);
	});
});
