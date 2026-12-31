import { useLoaderData, useRevalidator } from 'react-router';

const username = 'RajeshKaliaWeb';
const profileUrl = `https://github.com/${username}`;

export default function Github() {
    const { profile, error } = useLoaderData();
    const revalidator = useRevalidator();

    return (
        <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
            <h1 className="mb-6 text-3xl font-bold tracking-tight">GitHub</h1>

            <article className="flex flex-col gap-6 rounded-2xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
                {profile?.avatar_url && (
                    <img
                        src={profile.avatar_url}
                        alt={`${profile.login || username}'s GitHub avatar`}
                        className="size-32 shrink-0 rounded-2xl object-cover sm:size-48"
                        decoding="async"
                    />
                )}

                <div className="min-w-0 flex-1">
                    <h2 className="break-words text-2xl font-bold">
                        {profile?.name || profile?.login || username}
                    </h2>

                    {profile && (
                        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <dt className="text-slate-300">Followers</dt>
                                <dd className="mt-1 text-xl font-semibold">{profile.followers}</dd>
                            </div>
                            <div>
                                <dt className="text-slate-300">ID</dt>
                                <dd className="mt-1 break-words text-xl font-semibold">{profile.id}</dd>
                            </div>
                        </dl>
                    )}

                    <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500"
                    >
                        View GitHub profile
                    </a>
                </div>
            </article>

            {error && (
                <div role="status" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                    <p>{error}</p>
                    <button
                        type="button"
                        disabled={revalidator.state !== 'idle'}
                        onClick={() => revalidator.revalidate()}
                        className="mt-3 rounded-lg border border-amber-400 px-4 py-2 font-semibold disabled:opacity-50"
                    >
                        {revalidator.state !== 'idle' ? 'Loading…' : 'Try again'}
                    </button>
                </div>
            )}
        </section>
    );
}

export async function gitLoader({ request }) {
    try {
        const response = await fetch(
            `https://api.github.com/users/${username}`,
            {
                signal: request.signal,
                headers: { Accept: 'application/vnd.github+json' },
            }
        );

        if (!response.ok) {
            const error = response.status === 403 || response.status === 429
                ? 'GitHub profile data is temporarily unavailable. Please try again later.'
                : `Could not load GitHub profile data (HTTP ${response.status}).`;

            return { profile: null, error };
        }

        const profile = await response.json();
        return { profile, error: null };
    } catch (error) {
        if (request.signal.aborted) throw error;

        return {
            profile: null,
            error: 'Could not connect to GitHub. Please try again.',
        };
    }
}
