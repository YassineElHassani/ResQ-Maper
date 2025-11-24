const getEnvVar = (key: string, fallback?: string) => {
	const value = import.meta.env[key as keyof ImportMetaEnv]
	if (value === undefined || value === null || value === "") {
		if (fallback !== undefined) {
			return fallback
		}
		throw new Error(`Missing required environment variable: ${key}`)
	}
	return value
}

export const API_BASE_URL = getEnvVar("VITE_API_URL", "http://localhost:5000")
