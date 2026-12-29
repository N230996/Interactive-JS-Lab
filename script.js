
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: white;
    color: #102f5c;
}

header {
    background: #071b3a;
    color: white;
    padding: 20px;
    text-align: center;
}

header h1 {
    margin-bottom: 5px;
}

nav {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 18px;
}

nav a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

nav a:hover {
    color: #8db9f0;
}

.hero {
    background: #eaf1fb;
    padding: 100px 20px;
    text-align: center;
}

.hero h2 {
    font-size: 38px;
    margin-bottom: 15px;
}

.hero p {
    margin-bottom: 25px;
}

.btn {
    background: #071b3a;
    color: white;
    padding: 12px 20px;
    text-decoration: none;
    border-radius: 5px;
}

section {
    padding: 60px 8%;
    text-align: center;
}

section h2 {
    margin-bottom: 25px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.card {
    background: #f3f6fb;
    padding: 25px;
    border: 1px solid #dce5f1;
    border-radius: 10px;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px #102f5c20;
}

.card h3 {
    margin-bottom: 15px;
}

.card p {
    margin: 8px;
}

button {
    background: #102f5c;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-top: 12px;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background: #28609b;
}

input {
    padding: 11px;
    border: 1px solid #b8c9e1;
    border-radius: 5px;
    margin: 8px;
    width: 90%;
    max-width: 300px;
}

#scopeResult,
#functionResult,
#triggerResult,
#popupResult {
    background: #eaf1fb;
    padding: 15px;
    margin-top: 20px;
    border-radius: 5px;
}

.alternate {
    background: #f5f8fd;
}

.food-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

/*.food-card {
    background: #f3f6fb;
    border: 1px solid #dce5f1;
    padding: 15px;
    border-radius: 10px;
}

.food-card h3 {
    margin-top: 10px;
}

.food-card p {
    margin: 8px;
    font-weight: bold;
}

.food-image {
    height: 130px;
    background: #dce8f7;
    display: grid;
    place-items: center;
    font-size: 65px;
    border-radius: 8px;
}*/

.cart {
    background: #f3f6fb;
    margin-top: 45px;
    padding: 25px;
    border-radius: 10px;
    max-width: 650px;
    margin-left: auto;
    margin-right: auto;
}

.cart h3 {
    margin: 12px;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-bottom: 1px solid #dce5f1;
    gap: 10px;
}

.cart-item button {
    padding: 5px 9px;
}

footer {
    background: #071b3a;
    color: white;
    text-align: center;
    padding: 35px;
}

footer p {
    margin-top: 10px;
}

@media(max-width: 600px) {
    .hero h2 {
        font-size: 28px;
    }

    nav {
        gap: 12px;
    }

    nav a {
        font-size: 11px;
    }

    section {
        padding: 45px 5%;
    }
}
/* Food Images */

.food-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 10px;
    margin-bottom: 12px;
}

/* Food Cards */

.food-card {
    padding: 15px;
    border-radius: 12px;
    background-color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    text-align: center;
    overflow: hidden;

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: white;
    color: #102f5c;
}

header {
    background: #071b3a;
    color: white;
    padding: 20px;
    text-align: center;
}

header h1 {
    margin-bottom: 5px;
}

nav {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 18px;
}

nav a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

nav a:hover {
    color: #8db9f0;
}

.hero {
    background: #eaf1fb;
    padding: 100px 20px;
    text-align: center;
}

.hero h2 {
    font-size: 38px;
    margin-bottom: 15px;
}

.hero p {
    margin-bottom: 25px;
}

.btn {
    background: #071b3a;
    color: white;
    padding: 12px 20px;
    text-decoration: none;
    border-radius: 5px;
}

section {
    padding: 60px 8%;
    text-align: center;
}

section h2 {
    margin-bottom: 25px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.card {
    background: #f3f6fb;
    padding: 25px;
    border: 1px solid #dce5f1;
    border-radius: 10px;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px #102f5c20;
}

.card h3 {
    margin-bottom: 15px;
}

.card p {
    margin: 8px;
}

button {
    background: #102f5c;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-top: 12px;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background: #28609b;
}

input {
    padding: 11px;
    border: 1px solid #b8c9e1;
    border-radius: 5px;
    margin: 8px;
    width: 90%;
    max-width: 300px;
}

#scopeResult,
#functionResult,
#triggerResult,
#popupResult {
    background: #eaf1fb;
    padding: 15px;
    margin-top: 20px;
    border-radius: 5px;
}

.alternate {
    background: #f5f8fd;
}

.food-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

/*.food-card {
    background: #f3f6fb;
    border: 1px solid #dce5f1;
    padding: 15px;
    border-radius: 10px;
}

.food-card h3 {
    margin-top: 10px;
}

.food-card p {
    margin: 8px;
    font-weight: bold;
}

.food-image {
    height: 130px;
    background: #dce8f7;
    display: grid;
    place-items: center;
    font-size: 65px;
    border-radius: 8px;
}*/

.cart {
    background: #f3f6fb;
    margin-top: 45px;
    padding: 25px;
    border-radius: 10px;
    max-width: 650px;
    margin-left: auto;
    margin-right: auto;
}

.cart h3 {
    margin: 12px;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-bottom: 1px solid #dce5f1;
    gap: 10px;
}

.cart-item button {
    padding: 5px 9px;
}

footer {
    background: #071b3a;
    color: white;
    text-align: center;
    padding: 35px;
}

footer p {
    margin-top: 10px;
}

@media(max-width: 600px) {
    .hero h2 {
        font-size: 28px;
    }

    nav {
        gap: 12px;
    }

    nav a {
        font-size: 11px;
    }

    section {
        padding: 45px 5%;
    }
}
/* Food Images */

.food-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 10px;
    margin-bottom: 12px;
}

/* Food Cards */

.food-card {
    padding: 15px;
    border-radius: 12px;
    background-color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    text-align: center;
    overflow: hidden;
}

/*typewriter*/
.welcome-content{
    position:relative;
    z-index:2;
    text-align:center;
    padding:60px 20px;
    color:white;
    background:#172b42;
    border-radius:12px;
}
.welcome-content h2{
    font-size:32px;
}
.welcome-content h3{
    color:turquoise;
    min-height:35px;
}

/*particle.js*/
#particles-js{
    position:absolute;
    top:0;
    left:0;
    width:100%;
    height:100%;
    background:#6699eb;
    z-index:0;
}
.home-section{
    position:relative;
    overflow:hidden;
    min-height:350px;
    width:100%;
    background-color:#101b2d;
}
#particle-js canvas{
    display:block;
    width:100%;
    height:100%;
}
.welcome-content{
    position:relative;
    z-index:1;
    text-align: center;
    padding:70px 20px;
    color:white;
    pointer-events:none;
}
.welcome-content h3{
    color:turquoise;
    min-height:35px;
}

/* vanilla tilt*/
.food-card{
    transform-style:preserve-3d;
    transition:transform 0.3s ease;
    border-radius: 12px;
    background:white;
    padding:15px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.15);
}
.food-card img{
    width:100%;
    height:180px;
    object-fit:cover;
    border-radius: 10px;
}
.food-card button{
    cursor:pointer;
    border: none;
    padding: 10px 20px;
    border-radius:6px;
}}

