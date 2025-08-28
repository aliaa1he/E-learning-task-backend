export function catchError(fn) {
    return (req, res) => {
        fn(req, res).catch(err => {
            console.error("Unexpected error:", err);
            let msg = err && err.message ? err.message : JSON.stringify(err);
            res.status(400).json({ message: msg });
        });
    };
}
