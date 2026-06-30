window.CONFIG = {
    API_URL:
        window.location.hostname === "localhost"
            ? "http://localhost:3000"
            : `${window.location.protocol}//${window.location.hostname}:3000`
};