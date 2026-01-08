import * as v from 'valibot';

export const profileSchema = v.object({
	name: v.pipe(
		v.string(),
		v.trim(),
		v.minLength(2, 'Name must be at least 2 characters'),
		v.maxLength(100, 'Name must be at most 100 characters')
	),

	bio: v.pipe(
		v.string(),
		v.trim(),
		v.maxLength(160, 'Bio must be at most 160 characters')
	)
});

export type EditProfileInput = v.InferInput<typeof profileSchema>;
export type EditProfileOutput = v.InferOutput<typeof profileSchema>;
