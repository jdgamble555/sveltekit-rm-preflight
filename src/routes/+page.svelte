<script lang="ts">
	import { profileSchema } from '$lib/profile-schema';
	import { profileForm } from '$lib/profile.remote';

	type SubmitRemoteFunction = Parameters<typeof profileForm.enhance>[0];

	const onSubmit: SubmitRemoteFunction = async ({ data }) => {
		alert('Profile updated successfully with: ' + JSON.stringify(data));
	};
</script>

<main class="mx-auto w-full max-w-xl mt-5">
	<div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
		<h1 class="text-xl font-semibold text-gray-900">Edit profile</h1>
		<p class="mt-1 text-sm text-gray-600">Update your name and bio.</p>

		<form class="mt-6 space-y-5" {...profileForm.preflight(profileSchema).enhance(onSubmit)}>
			<div>
				<label for="name" class="block text-sm font-medium text-gray-900">Name</label>
				<input
					{...profileForm.fields.name.as('text')}
					oninput={() => profileForm.validate({
						preflightOnly: true
					})}
					class="aria-invalid:border-red-500 mt-2 block w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 shadow-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
				/>
				{#each profileForm.fields.name.issues() as issue (issue.message)}
					<p class="text-red-600">{issue.message}</p>
				{/each}
			</div>

			<div>
				<div class="flex items-center justify-between gap-3">
					<label for="bio" class="block text-sm font-medium text-gray-900">Bio</label>
					<span id="bio-help" class="text-xs text-gray-500">Max 160 characters</span>
				</div>

				<textarea
					{...profileForm.fields.bio.as('text')}
					oninput={() => profileForm.validate({
						preflightOnly: true
					})}
					rows="4"
					placeholder="A short bio about you…"
					class="aria-invalid:border-red-500 mt-2 block w-full resize-y rounded-xl border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 shadow-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
				></textarea>
				{#each profileForm.fields.bio.issues() as issue (issue.message)}
					<p class="text-red-600">{issue.message}</p>
				{/each}
				<p class="mt-2 text-xs text-gray-500">You can mention what you build, learn, or like.</p>
			</div>

			<div class="flex items-center justify-end gap-3 pt-2">
				<button
					type="reset"
					class="rounded-xl px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
				>
					Cancel
				</button>

				<button
					type="submit"
					class="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900/20"
				>
					Save changes
				</button>
			</div>
		</form>
	</div>
</main>
