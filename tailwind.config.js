/** @type {import('tailwindcss').Config} */
module.exports = {
  "content": [
    "./src/**/*.{ts,tsx}"
  ],
  "corePlugins": {
    "preflight": false
  },
  "theme": {
    "extend": {
      "colors": {
        "brand": {
          "navy": "#0b2b4a",
          "navy-2": "#103a62",
          "blue": "#175dcc",
          "primary": "#0b4268",
          "primary-hover": "#08324f",
          "blue-soft": "#eaf2ff",
          "orange": "#f06431",
          "orange-text": "#d2430f",
          "ink": "#10253b",
          "muted": "#5f7082",
          "line": "#dce4ea",
          "warm": "#f7f8f5",
          "white": "#ffffff",
          "green": "#16836a"
        }
      },
      "screens": {
        "down-1279": {
          "raw": "(max-width: 1279px)"
        },
        "down-1250": {
          "raw": "(max-width: 1250px)"
        },
        "down-1200": {
          "raw": "(max-width:1200px)"
        },
        "down-1150": {
          "raw": "(max-width: 1150px)"
        },
        "down-1100": {
          "raw": "(max-width:1100px)"
        },
        "down-1000": {
          "raw": "(max-width: 1000px)"
        },
        "down-960": {
          "raw": "(max-width: 960px)"
        },
        "down-900": {
          "raw": "(max-width: 900px)"
        },
        "down-850": {
          "raw": "(max-width: 850px)"
        },
        "down-700": {
          "raw": "(max-width: 700px)"
        },
        "down-680": {
          "raw": "(max-width:680px)"
        },
        "down-600": {
          "raw": "(max-width:600px)"
        },
        "laptop": {
          "raw": "(min-width: 1251px) and (max-width: 1450px)"
        },
        "down-820": {
          "raw": "(max-width: 820px)"
        },
        "down-640": {
          "raw": "(max-width:640px)"
        },
        "down-620": {
          "raw": "(max-width: 620px)"
        },
        "down-540": {
          "raw": "(max-width: 540px)"
        },
        "down-420": {
          "raw": "(max-width: 420px)"
        },
        "down-380": {
          "raw": "(max-width:380px)"
        },
        "down-360": {
          "raw": "(max-width: 360px)"
        }
      }
    }
  }
};
