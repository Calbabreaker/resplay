export default function myInitializer() {
    const progress = document.getElementById("progress");
    return {
        onProgress: ({ current, total }) => {
            if (!total) {
                console.log("Loading...", current, "bytes");
            } else {
                const value = Math.round((current / total) * 100);
                progress.style.width = `${value}%`;
            }
        },
        onSuccess: async () => {
            console.log("Sucesfully loaded WASM");
        },
        onFailure: (error) => {
            console.error(error);
            alert("Failed to load WASM!");
        },
    };
}
