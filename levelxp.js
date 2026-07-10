// Spotify Level + XP Bar (Spicetify Extension)

(function () {

    let xp = Number(localStorage.getItem("spotify_xp")) || 0;
    let level = Number(localStorage.getItem("spotify_level")) || 1;

    let activeMinutes = Number(localStorage.getItem("spotify_minutes")) || 0;

    function addXP(amount) {
        xp += amount;

        if (xp >= level * 100) {
            xp -= level * 100;
            level++;
            Spicetify.showNotification("LEVEL UP! Level " + level);
        }

        localStorage.setItem("spotify_xp", xp);
        localStorage.setItem("spotify_level", level);
    }


    // Add XP every minute Spotify is open
    setInterval(() => {
        addXP(5);
        activeMinutes++;

        localStorage.setItem(
            "spotify_minutes",
            activeMinutes
        );

    }, 60000);


    function showBar() {

        let old = document.getElementById("xp-bar");

        if (old) {
            old.remove();
            return;
        }

        let bar = document.createElement("div");

        bar.id = "xp-bar";

        bar.innerHTML = `
        <div style="
        position:fixed;
        top:20px;
        left:50%;
        transform:translateX(-50%);
        background:#111;
        color:white;
        padding:20px;
        border-radius:15px;
        font-size:18px;
        z-index:9999;
        font-family:Arial;">
        
        🎵 Spotify Level<br>
        ⭐ Level: ${level}<br>
        ⚡ XP: ${xp}/${level * 100}<br>
        ⏱ Active Minutes: ${activeMinutes}

        </div>
        `;

        document.body.appendChild(bar);
    }


    document.addEventListener(
        "keydown",
        function(e) {

            if (e.key === "F2") {
                e.preventDefault();
                showBar();
            }

        }
    );


})();
