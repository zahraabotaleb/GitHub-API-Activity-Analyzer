import { useState } from "react"
import { getGitHubUser, getGitHubRepos, getRepoLanguages, getGitHubActivity } from "../Services/GithubApi"

const GitHubProfile = () => {
    const [username, setUsername] = useState('')
    const [user, setUser] = useState(null)
    const [repos, setRepos] = useState([])
    const [languages, setLanguages] = useState({})
    const [languageStats, setLanguageStats] = useState({})
    const [activity, setActivity] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    async function handleSearch() {
        if (!username.trim()) {
            setError('please enter a GitHub username')
            return
        }
        setLoading(true)
        setError('')
        try {
            const data = await getGitHubUser(username);
            setUser(data);
            const reposData = await getGitHubRepos(username);
            setRepos(reposData);
            const languagesData = {};
            for (const repo of reposData) {
                const repoLanguages = await getRepoLanguages(username, repo.name);
                languagesData[repo.name] = repoLanguages;
            }
            setLanguages(languagesData);
            const stats = {};
            for (const repoLanguages of Object.values(languagesData)) {
                for (const language of Object.keys(repoLanguages)) {
                    stats[language] = (stats[language] || 0) + 1;
                }
            }
            setLanguageStats(stats)
            const activityData = await getGitHubActivity(username);
            setActivity(activityData);

        } catch (err) {
            console.log(err);
            setError(err.message);
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 fw-bold">GitHub Profile</h2>
            <div className="input-group mb-4">
                <input type="text" className="form-control" placeholder="Enter GitHub username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <button className="btn btn-dark" onClick={handleSearch}>{loading ? 'loading...' : 'search'}</button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {user && (
                <div className="card mb-4 shadow-sm">
                <div className="card-body d-flex align-items-center gap-3">
                    <h3>{user.name}</h3>
                    <img src={user.avatar_url} alt="profile" className="rounded-circle" width="90" height="90" />
                    <p>Followers:{user.followers}</p>
                </div>
                </div>
            )}
            <h3>Repositories</h3>
            <div className="row g-3">
            {repos.map((repo) => (
                <div className="col-md-6" key={repo.id}>
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                    <h3 className="card-title">{repo.name}</h3>
                    <p className="card-text">{repo.description || 'No description available'}</p>
                    <p className="mb-1">⭐ Stars:{repo.stargazers_count}</p>
                    <p>Language:{repo.language || 'Not specified'}</p>
                    </div>
                    </div>
                </div>
            ))}
            </div>
            <h3 className="mb-3">Programming Languages</h3>
            <div className="row g-3 mb-4">
            {Object.entries(languages).map(([repoName, repoLanguages]) => (
                <div className="col-md-6" key={repoName}>
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                    <h4>{repoName}</h4>
                    {Object.keys(repoLanguages).map((languages) => (
                        <span key={languages} className="badge bg-primary me-2 mb-2">{languages}</span>
                    ))}
                </div>
                </div>
                </div>
            ))}
            </div>
            <h3 className="mb-3">Language Statistics</h3>
            <div className="row g-3 mb-4">
            {Object.entries(languageStats).map(([language, count]) => (
                <div className="col-md-4" key={language}>
                    <div className="card shadow-sm">
                        <div className="card-body text-center">
                            <h5>{language}</h5>
                            <h3 className="fw-bold">{count}</h3>
                            <p className="text-muted mb-0">Repositories</p>
                        </div>
                        </div>
                        </div>
            ))}
            </div>
            <h3 className="mb-3">GitHub Activity</h3>
            <div className="list-group mb-4">
            {activity.map((event) => (
                <div className="list-group-item" key={event.id}>
                    <h5 className="mb-2">Type: {event.type}</h5>
                    <p className="mb-1">Date:{new Date(event.created_at).toLocaleDateString()}</p>
                    <p>Repository:{event.repo?.name || 'Unknown repository'}</p>
                </div>
            ))}
        </div>
    </div>
    )}

export default GitHubProfile;