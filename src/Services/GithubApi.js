export async function getGitHubUser(username) {
    const response = await fetch(
        `https://api.github.com/users/${username}`
    );
    console.log("status:" , response.status)
    if (!response.ok) {
        throw new Error('Failed to fetch GitHub user')
    }
    const data = await response.json();
    return data;

}
export async function getGitHubRepos(username) {
        const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        if (!response.ok) {
        throw new Error('Failed to fetch GitHub repositories')
    }
    const data=await response.json();
    return data;
}
export async function getRepoLanguages(username, repoName) {
    const response = await fetch(`https://api.github.com/repos/${username}/${repoName}/languages`);
    if (!response.ok) {
        throw new Error('Failed to fetch GitHub languages')
    }
    const data = await response.json();
    return data;
}
export async function getGitHubActivity(username) {
    const response = await fetch(
        `https://api.github.com/users/${username}/events`
    );
    if (!response.ok) {
        throw new Error('Failed to fetch GitHub activity')}
        const data = await response.json();
        return data;

    }