// ==UserScript==
// @name         MCDevTheme - 开发者平台主题管理器
// @namespace    https://github.com/Yolkcookie/MCDevTheme
// @version      1.0.3
// @description  适用于开发者内容管理平台的第三方多主题美化与配色管理器：内置原皮及8套可软卸载皮肤（方块世界、简约浅白、极客暗黑、居家木纹、极简工业、奶油曲奇、橙色警告、贺新春），支持本地 JSON 主题包导入。
// @author       Yolkcookie
// @license      MCDevTheme-NC-SA-1.0
// @match        https://mcdev.webapp.163.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAASJElEQVR42tWaeYxkV3XGf3d5ay1d3dPds9Iz42U89tjG0Lax7ISGYIKBLApJowiJ2BBwFEJIpCxSEpF2QyKcDREpkBCFQAJKwkyiBCGWYIzpsSc2sQfwMj2bZ+mZ3qb36qpX9bZ7b/5oGwweYGyFiFyppCrp1dM97/vOOd8734UXucbGxuSYG5Pf+u3G5NgYkv8Pa3T/qHr2+/jZO9/4/qm33v7cQACcc2K/G1X73ahyDvEjs/mRB0Y0wAeeeMtlf7b+js/c27rT3du6032w847977nvp4YA7v7o3d7zENv43/96IC/qhr915G2vaF6Y+buBHdG19Ua9LNKcqZMzeuVC/vDuG26664PXfPjEA0+9Ycuc3nKPUs4sLxTj77rtUwsA+/ePqje/+YD5vw5AOAcvfevm+Ka33/jXW67d8taFkzPMTs6WmwZ79MzT88ycXiqve8P1es9NlyWz/1UeuG1X/LpdQ62tnTykm7g5U3Lv8X86/ZHx8YnSuTF5DzAuxu3/TQBjSMaxN//6FTsqg+p87xUD9AwGpjm7ospCMHdukWQpY9ueIesXuZxf2kntxt/h5v4HzY3bjrogKDRBlbztvt5Ni/feue+Tn3+WVve8asIIgXuxAbygqqFDZXUgW3FVuoFdm+TgFf1ID8pEcM2P7+G61+ySuS1dmeblWlJxnz1zh/r4k6P6qdmdLl9fM8JPXu6i8nN/d/QX/+0v/mv0uvFXT5RC4J7Jjx8+Aj/x+1duH37TVSeHrtsStdYz54QTndUUW1h6NlfxfI3QGQ/9h+BU9114gaVb+AgEezcd5catX7V9Pat4YSBlQhrK8MPtefEnv/zKjy8iYP+nX3h+qEu66lWIsa+Oiebp6frycuvdyUri9dRCKlEgosin1gjxpWD5ZJODH3uCqWMWb9drcc7hCYMfCM6by5ls3SS2X5gVm9WC0ZsqfqWqb7Ve8ZY77t7XDRev/sb4+AGz342qa+4ZFRPjE+5/BQHnEH97eFj/yo2Hi747+uq3/MLQHJ6M48B323c0xNAV/RTdkq9/4SxHv7ZAp9XCH7waPfJhtMsRypIFMS9J5/jxU/dz5ewkqg7FcOA6+6QpI6N9qei23aO69P7gndd/6r4Xkh/fN4D9blS9WWxA+seH3rR3oNd737mV5s8fn1kTSWmExFH1fM4dWmJxoYMRgu1bKrzmtZfTaozw0IVX4peaW87dz83Th4jKDpkXghW4zJEPSpKbfSeutLYReypwvSinPi2T4J479n7w2Hfv4ZIDGN0/qvaPHrBC4D7+wJ2N/t3Rb7fKzm8Wfl4pO7i1birOTa0xV6astHPOfXWZqpOMvGKI6161DaVAu4R2th3zL012tedJvQpGSAQbldMJQeQkRZrz6NBmtv30LntN9SS6XpPnF5POUrv9oc5M+Oe/91P/tLrRyceEuEjZfX4ADsEGbOIfn/qlu/rr8Xurdb07XTesdDtmLmmqMoBtpyTyyYyHtqwz9fAil58X/MR7XkY03MO5C0s0qj3USpj8wFE8QjZvivGlwliHkgKtBWdWEr7y38eY2zmC95v3sk8eZE/lC0br88qrN0jb4mzdVd7/9us/+ffftbdvV8bv5ru4B/GJJ3/pVQTFHzk/v3U5L+ksBWWSp2o5bavCWKyBrlHsbmpen/by1FqbbpEzn7SJOoLUFSylq+Q2QnsBndUu50xOXz2mv1ZhOUn58pOzTM50qZMTVQUqDvjm0q0c7+xTV8X3ub3moNnWULuC0P/YZ6bf8baKX/391/Chh3BOCCHcxRAQgBu+e9i76Q3Vqeuu7t8aGFF0ikJlxsjSGIQATyoaYYUBXSM4VdI6tMjjT5+nensf6oYKKPCkRkgQORR/s4JtWlACpEMFHl968gLtbsqv/Fwb2+rw4ak30fide8GUGBHQTR2D/hw3175k9246Ztbahff5fz0xs3D/o7sOHqR8Rhy65yEAMDw8zPTK4e7cI22zZ2tDDfaFEiVQQoKARlhla6UXIaF8mYcY7GegK+n2Wkxq0U7R8GIKaWinXTppRiAUEoUSgqSbsbxu+NN3rTLyxjU+/VEfaxRCCcq8RAQBFa9LK9jJ5zu/Lr/y0IdYPvwR0+7odCsjODfB96QQwOpfPiT8d8fSbVFqablrZQJhj6a3L8TXmnbe5awpGAzrlInB1B2bG5todRIKz/KSSh9KSkphCaxHK1igs9Al7o0RKBQCAXh+icuh6JR4fo6xmjxTRKKLdYLW8eOsTrXozgt6nVCx1uIHNTIBEA0NycFT6+8WxvVWd8QuDLVI1gvSrkEIQb0SUvNDitKAAIUkLwtK55BInLMoJZBCEwcBg8MDSK1IziaI1EIgOT7X5fUvXaJ/c8C57bdy+e11LuudJhFDzM+WLDx+ktXTs5QyItZLLjp+SGSP56uPNY78FVPY51L/ohrEtS36/oT2ZI5/ex/xVTF5t2RuusXchQ5X7xykr+ZjnCMpc3JbbNzTwUreZbXoUg9iGn6Eqirin+1l7WqDO5iQPdGlVoG5XS9jpraTbEsfQ6Hk/PEJmhMPM9O6E4VBxlXiucfwD/8bdsmgpYSJ798HBODuHh72uuH6cSPc7iK1VhlkcEuVxuv6qGnN0bkm3aTg6sv6uXJXL9oTlKUDB1ZYSmvACSyW2PMpSkMzTVChQmlNcSylUqswuHeQQFpWFtZ5+NAFHvvaGdr5IPay38V5AX2H/5nGqYO0CmuTspSB552u7Zi9amKC8tm9XhSBw8Ar6xVKa1lTGel6Tut8SsdkNHKDSB1eVXFiZpmp+TX27NzEru29COXAgCcERlgkiqw0WGeJwxDpoMgs0dURgSdJ1lf5xlNrPPDlM6ws5FTrlmojpCkErszxVs5hpYcKFA3foNTFZdtFKWSdwfc0V/X20o4yZuoFiQcL7RTvyy3CKwKKK33SzDJ5agmMpb8vpl4LMViKwoHYADfSPg2/Qih9Cpmzlrc5eazJYw8tMnV8iaCmqPX52DTFlSC0T6l9nBdgrcXzfDylyYpCPDRxqe8DQmKdw1rYvaOXvapG+HCKH2oCJ5GfX4cnU1SkCDxJlhZMT6/xxMkLrKx38bRECUEoNXUdUQ8iKhWPZNFw/2dm+dK/T7O6mFOp+4h5g1ssEIHA4HBY+k58Cb85C8rDOYvFEUW+GxkZuTQEhNv4xL7GOIvpGAYeLnDzkqXMYjyBzB1GQFFYCmupBZpTcy2mppvs3tnLdbsHqYcBTjlmV1c5/MgS//3oLGluiWMNEsqjGeZEF/bFeDt99MwaA0/9KZW1KawX4YREaUFcDXDOivxSKYQAay2NOGSwXiErLKtpBtMltA1SgnUgAkGZw/mswyYClJSIQHNmvsl8knD90CCt84YHHzjPWpIR131ipTDWIhGwapCegK6leDTFX0yIozaFFyPFhrZRSqGUJM+Nu6QcGP6WpgOBoBaF7BxokGQZq0kObbC+RB9NMblFDEeYWDGfF2x+tMCrQOulmjKCQ5MzTE8keJGmUvUpTiS4tsG7oY514CSgJcyXmKIk9zUiCIg9SZ4b8szgWYctDZ0k5+AjEz84Bw4D1lk8LTkys8Rcs42SECjJ9kZMoxaChCwz8PWEymfaNL5pkVKiS+h9tKDnCymcyAmqPlGvh13M6D64Qnq4SZmWSF+gpgtcx4IAg0WFmp6eCmGs8QOFtZYo9PB9TdLOcRcH4GJaCIIZjROO6ZU2Zx85xhVbGgzWApRS1OIAKSVJmtNSGWWrZPODOfFZA6nF1RRyNodj68hrY/KphPRkghMgY4VvFd5jKWrVkliHcZZ6Naanp4rWCucceWHpqcf01au0kpRON0MqwSVTqN0XUxjLcitjrtPl1HwTXI048DClRQJD/XUCrTi7sEbhO8JZA1JsiBMNzhPwZJdyoQta4nmKvkaN2PdZW+hgfUEcBEihqFUifE9hjCXPDWk3p7GlD8/3cK3us3xmhOc34+c3ssOw9xoh+ioB/fWILLd4StAtDd3CsNJK8T3NQE3QE/lcvW0TSV6w3s3JS4NzgmrgA7CWZMhAEimP/r4a2tekaYEXKnSg8ZXGGYd1jjwvybol1licdRhjmV9Y5sJSk2oUUZbmojX/op14e5Y5Twt8JdncE4IU+FqS5iVpaVlPu0SexNcS31PUIp/Y18yuJeRmg9e1KMBXmoVEUDoorcUXgjj0KT2FkJIkzyhMCd0SKRXOWQSCKPKZnl9krZlQiUOEEChP4S4CwUUb2YVmytxqh9JYSmsJtWRbT8xgT0zka6yFtW7BhVbKWpKRFiVSCHxPgQAhBDiLUiClwFiL1pq+apV6JcYKh7GWdtphub1OURQo4RDKI6r4hBUfYy1CgudrKrWAqOKJS5YSCkgLg7UOLSTOgRNQCz229UY4IPIVypastEuaXclALQTn6GYlW3piGhWf6eUE4zaqRxz4KCXJigKbG7LMkGY5zlqcUOTRAEYH1FjClAalND3VKtU4QilBaS4+XpEXS+L+euR8LTc4jaMoLcutlLywlBa21DyiTdtoRVuRbDS9uWaHwXqVoU11wOErxWA9RgmBdQ4tJc31Nk9PzZF2S5x1SCeo+j6i0kcW9IFQ4KAnjumrVQm0j7WOsjAUeem4JC00DLGngv5qYK7c2uvi0CMrS9aTnPlmQjXUCOfIraLduJxsYA/VyKcwlkYl4pY9Q/TXqzQ7GVo+8/alFNPzSxw9M01eFDhAaUmjXqVejdHaw5UFftmmv16lEoUYY5FKoJRw683UZGkZcBEtJL9zooJYXb3M5qWdqoae2j3Yo15xxTYz1N+DUJBbQ08csLm3SiQNwlmcX2OwXmFHo0JhDL6EyPOYb3ZYTlJwoIWkk2Ybiex7VKoBUSVACknpQNmUKJkhyFbQvsZai1AQVn0TBJ7ytValMWcGJybcd4+CvkNkj4M4Mjnp7r9h+wFrXCdU3vD2vnpUCT3XKXKLFTIQUAl8KDpk7TW09qiV6/TEPofPLrKw3iEOPJbbHQpjudAqsXajuwfaoxqHxLGPA8rSEMYB2pXYNEV7HlIK5hZXjfakCANP5mmxkhf2fSus/8bEYid/jtL5waPFj/3qGy97SV/lvetJctf8WpPCYpLeq0QlvSBXF2dpdnKqYciebZtopV0eObnAYrPLlt6YgbpPXjiemO4gtELgMKVDKkEYexR5idIKrSV5t6AoLZ6vbNrJnRRCRdXQKS0+trbaef+hydPnXqg/IMZGRvQv//XnTv/kH+9/20K7+8rSiYlIS2V7tsrF7T9Wqr6dDuewCLY0quzY1GBTNcDzJKWxSCdxgB97BBUPxEY5tdbRaedkaYlyBis8iKuuUvXKIPCk1ko5+HInSW/73KGn3nlo8vS5kZHv7a99z/H6xNSUHRtD/trgqLzrU587+8XHz33i1Xu3nsl7dlzv9Qz2B/m6qGYXTBAGsjcOiTyPVppRGEPoKaQQOCHoOIExUOQGZzeQd3ZjMiV6BsgH9hiFlWHZlqXleLebv+fBydO/O7WwOj06OqomJyeZmpqyL8ofmJjAHZicdPtHR9X+I0e49Rfe+fh1N9z+CeVReK2Zl29W3TAzwp2YXXHVUIuldkqaF/RXI3oqIYW1LLQKsm6JKS3uGfJ6niKqBCbvu0zIqCp11myWzeU/mkn9tz/61LGvu42nLT8yOfkDPbQX5FLuHx1Vbz6wMep+3123X9njinvysnzL3Fqb0jgzUI/EajuVga/Z2V9ntZ1x35FFimeksOcpapXQlhintVJJ7x5Spz4husn7Hrzvs2cARkdRBw5wyS7Ni7FZxdjYmBofHy8Bxt9086vbefF+KcVtA/UQJUXZyY2KPC3K0vGfRxbIjKVRr7j+RtUUxupmJ8FavtoOt/3hwa/854MAIyMjemJiwjy3wvzQfOKNowbIfZOj4llE3vP6a9+2rVF770Aj2j232mFpvWsacai+dm6dAmf66zXVqMSsJZ2nF9aa41957MSnNp74qDpw4IADXpTlql5sAM/mx+joqDoyOckbnl74xm2XX/4PUhtTFHbYWBe009K2jHC+1kpJuW6s+0A70nd98YFvPuZATG5s/gU/9R/K2j/67fMTv/EzN171W298+b/89k8Pu5+97Vr3ulv2ffKOW/dd/i0H6DnX/qgtMTbybc/37a/e95Ovu/HKbx0E+X71/EdqjY3xHUdvRkdRY/xwjuL8D1VJDuCfaMMhAAAAAElFTkSuQmCC
// @homepageURL  https://github.com/Yolkcookie/MCDevTheme
// @downloadURL  https://gitee.com/Yolkcookie/mcdev-theme/raw/main/dist/mcdev-theme.user.js
// @updateURL    https://gitee.com/Yolkcookie/mcdev-theme/raw/main/dist/mcdev-theme.user.js
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

/*
 * Copyright (c) 2026 Yolkcookie
 * License: MCDevTheme-NC-SA-1.0 (https://github.com/Yolkcookie/MCDevTheme/blob/main/LICENSE)
 * 人人免费使用，允许个人及工作室内部修改自用；严禁任何商业贩卖、变相收费、广告拉新引流及募集打赏；
 * 对外分发修改版本须保留署名、公开完整未混淆源码、继续沿用本协议并更换显著不同的项目名称与辨识标识。
 * 由 scripts/build-userscript.mjs 根据扩展源码自动生成，请勿手工修改本文件。
 */
(function initMcDevThemeUserScript() {
  'use strict';

  /* 若浏览器扩展版已接管当前页面，则避免重复注入样式与顶栏控件。 */
  if (globalThis.MCDEV_OREUI || globalThis.__MCDEV_THEME_USERSCRIPT_LOADED__) return;
  globalThis.__MCDEV_THEME_USERSCRIPT_LOADED__ = true;

  const STYLE_ID = 'mcdev-theme-userscript-style';
  const SWITCHER_ID = 'mcdev-oreui-switcher';
  const WOOD_TEX_URI = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiB2aWV3Qm94PSIwIDAgMjQwIDI0MCI+CiAgPCEtLSDkuInlnZfmn5TlkozmuKnmmpbnmoTmqKrlkJHljaHpgJrlrp7mnKjmi7zmjqXmnb/vvIjpppblsL7kuKXmoLzml6DnvJ3ooZTmjqXvvIkgLS0+CiAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI0MCIgaGVpZ2h0PSI4MCIgZmlsbD0iI2U4Y2ZhOCIvPgogIDxyZWN0IHg9IjAiIHk9IjgwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZTNjNzlkIi8+CiAgPHJlY3QgeD0iMCIgeT0iMTYwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZWJkNGIxIi8+CgogIDwhLS0g5p2/6Z2iMSAoeTogMC4uODApIOaJi+e7mOaoquWQkeWNoemAmuacqOe6ueS4juWwj+acqOe7kyAtLT4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiNjZmE5NzciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJNMCAxNiBDNDUgMTMsIDk1IDE5LCAxNDUgMTUgQzE4NSAxMiwgMjE1IDE3LCAyNDAgMTYiIHN0cm9rZS13aWR0aD0iMi4yIiBvcGFjaXR5PSIwLjU4Ii8+CiAgICA8cGF0aCBkPSJNMCAzMiBDMzggMzUsIDcyIDI4LCAxMTIgMzEgQzEzOCAzMywgMTUyIDI0LCAxNzQgMjYgQzE5OCAyOCwgMjIwIDM0LCAyNDAgMzIiIHN0cm9rZS13aWR0aD0iMS45IiBvcGFjaXR5PSIwLjUyIi8+CiAgICA8cGF0aCBkPSJNMCA1NCBDNTIgNTAsIDEwMiA1OCwgMTUwIDUzIEMxODggNDksIDIxNiA1NiwgMjQwIDU0IiBzdHJva2Utd2lkdGg9IjIuMSIgb3BhY2l0eT0iMC41NSIvPgogICAgPHBhdGggZD0iTTIyIDY4IEM1OCA2NiwgOTAgNzAsIDEyOCA2NyIgc3Ryb2tlLXdpZHRoPSIxLjYiIG9wYWNpdHk9IjAuNDQiLz4KICAgIDxwYXRoIGQ9Ik0xNjggNjkgQzE5NCA2NywgMjE0IDcwLCAyMzIgNjgiIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjQyIi8+CiAgICA8IS0tIOaflOWSjOaJi+e7mOWwj+acqOe7kyAtLT4KICAgIDxlbGxpcHNlIGN4PSIxNjQiIGN5PSIzOSIgcng9IjEzIiByeT0iNS41IiBzdHJva2Utd2lkdGg9IjEuOCIgb3BhY2l0eT0iMC41MiIvPgogICAgPGVsbGlwc2UgY3g9IjE2NCIgY3k9IjM5IiByeD0iNiIgcnk9IjIuMiIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNDgiLz4KICA8L2c+CiAgPCEtLSDmnb/pnaIxIOa1heWltuayueaJi+e7mOmrmOWFieeslOinpiAtLT4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmN2ViZDYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMC40OCI+CiAgICA8cGF0aCBkPSJNMTggMjMgQzU0IDIxLCA4NiAyNCwgMTE4IDIyIiBzdHJva2Utd2lkdGg9IjEuOCIvPgogICAgPHBhdGggZD0iTTE4OCA0NiBDMjA2IDQ1LCAyMjIgNDcsIDIzNCA0NiIgc3Ryb2tlLXdpZHRoPSIxLjYiLz4KICA8L2c+CgogIDwhLS0g5p2/6Z2iMiAoeTogODAuLjE2MCkg5omL57uY5qiq5ZCR5Y2h6YCa5pyo57q55LiO5bCP5pyo57uTIC0tPgogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2M5YTE2ZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICAgIDxwYXRoIGQ9Ik0wIDk3IEM0MiAxMDAsIDg4IDk0LCAxMzYgOTggQzE3OCAxMDEsIDIxMCA5NSwgMjQwIDk3IiBzdHJva2Utd2lkdGg9IjIuMiIgb3BhY2l0eT0iMC41NiIvPgogICAgPHBhdGggZD0iTTAgMTE2IEMyOCAxMTQsIDQ2IDEwOCwgNzIgMTA5IEM5OCAxMTAsIDExNCAxMTgsIDE1MiAxMTYgQzE4OCAxMTQsIDIxNiAxMTgsIDI0MCAxMTYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC41MiIvPgogICAgPHBhdGggZD0iTTAgMTM3IEM1NCAxNDAsIDEwOCAxMzMsIDE2MiAxMzggQzE5NiAxNDEsIDIyMCAxMzUsIDI0MCAxMzciIHN0cm9rZS13aWR0aD0iMi4xIiBvcGFjaXR5PSIwLjU2Ii8+CiAgICA8cGF0aCBkPSJNMTMyIDE0OSBDMTY2IDE0NywgMTk4IDE1MSwgMjI0IDE0OCIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNDIiLz4KICAgIDwhLS0g5p+U5ZKM5omL57uY5bCP5pyo57uTIC0tPgogICAgPGVsbGlwc2UgY3g9IjY4IiBjeT0iMTIyIiByeD0iMTQiIHJ5PSI1LjgiIHN0cm9rZS13aWR0aD0iMS44IiBvcGFjaXR5PSIwLjUiLz4KICAgIDxlbGxpcHNlIGN4PSI2OCIgY3k9IjEyMiIgcng9IjYuMiIgcnk9IjIuMyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNDYiLz4KICA8L2c+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjVlNmNjIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuNDQiPgogICAgPHBhdGggZD0iTTExNiAxMDUgQzE1NCAxMDMsIDE4NiAxMDYsIDIxOCAxMDQiIHN0cm9rZS13aWR0aD0iMS44Ii8+CiAgICA8cGF0aCBkPSJNMTQgMTQ2IEM0NCAxNDUsIDc2IDE0NywgMTA0IDE0NSIgc3Ryb2tlLXdpZHRoPSIxLjYiLz4KICA8L2c+CgogIDwhLS0g5p2/6Z2iMyAoeTogMTYwLi4yNDApIOaJi+e7mOaoquWQkeWNoemAmuacqOe6ueS4juWwj+acqOe7kyAtLT4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiNkMWFjN2MiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJNMCAxNzYgQzQ4IDE3MywgOTggMTc5LCAxNDggMTc1IEMxODYgMTcyLCAyMTYgMTc3LCAyNDAgMTc2IiBzdHJva2Utd2lkdGg9IjIuMSIgb3BhY2l0eT0iMC41NiIvPgogICAgPHBhdGggZD0iTTAgMTk4IEM0MCAyMDIsIDg0IDE5NSwgMTI4IDE5NyBDMTYwIDE5OSwgMTgwIDE5MSwgMjA2IDE5MyBDMjIyIDE5NCwgMjMyIDE5NywgMjQwIDE5OCIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjUyIi8+CiAgICA8cGF0aCBkPSJNMCAyMjAgQzU2IDIxNiwgMTE0IDIyNCwgMTY4IDIxOSBDMjAyIDIxNiwgMjIyIDIyMSwgMjQwIDIyMCIgc3Ryb2tlLXdpZHRoPSIyLjIiIG9wYWNpdHk9IjAuNTYiLz4KICAgIDxwYXRoIGQ9Ik0zNiAxODcgQzcyIDE4NSwgMTA0IDE4OCwgMTM0IDE4NiIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNDIiLz4KICAgIDwhLS0g5p+U5ZKM5omL57uY5bCP5pyo57uTIC0tPgogICAgPGVsbGlwc2UgY3g9IjE5NiIgY3k9IjIwNSIgcng9IjEyIiByeT0iNSIgc3Ryb2tlLXdpZHRoPSIxLjciIG9wYWNpdHk9IjAuNDgiLz4KICAgIDxlbGxpcHNlIGN4PSIxOTYiIGN5PSIyMDUiIHJ4PSI1LjIiIHJ5PSIyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC40NCIvPgogIDwvZz4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmYmYxZGYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMC41Ij4KICAgIDxwYXRoIGQ9Ik0yNCAyMDggQzY0IDIwNiwgOTggMjEwLCAxMzggMjA3IiBzdHJva2Utd2lkdGg9IjEuOCIvPgogICAgPHBhdGggZD0iTTE1OCAxODMgQzE4NiAxODEsIDIxMCAxODQsIDIzMiAxODIiIHN0cm9rZS13aWR0aD0iMS41Ii8+CiAgPC9nPgoKICA8IS0tIOWNoemAmuaoquWQkeacqOadv+aLvOe8nee6v+S4juS4i+aWueaflOWFieaPj+i+ue+8iOWQq+W+ruWwj+mUmeS9jeerluWQkeaOpeadv+e6v+S4juWchuWktOacqOmSieaEn++8iSAtLT4KICA8ZyBzdHJva2U9IiNjNDlkNmIiIHN0cm9rZS13aWR0aD0iMS42IiBvcGFjaXR5PSIwLjcyIj4KICAgIDxsaW5lIHgxPSIwIiB5MT0iODAiIHgyPSIyNDAiIHkyPSI4MCIvPgogICAgPGxpbmUgeDE9IjAiIHkxPSIxNjAiIHgyPSIyNDAiIHkyPSIxNjAiLz4KICAgIDxsaW5lIHgxPSIwIiB5MT0iMjM5LjIiIHgyPSIyNDAiIHkyPSIyMzkuMiIvPgogIDwvZz4KICA8ZyBzdHJva2U9IiNmOGVkZDkiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUyIj4KICAgIDxsaW5lIHgxPSIwIiB5MT0iMS4yIiB4Mj0iMjQwIiB5Mj0iMS4yIi8+CiAgICA8bGluZSB4MT0iMCIgeTE9IjgxLjYiIHgyPSIyNDAiIHkyPSI4MS42Ii8+CiAgICA8bGluZSB4MT0iMCIgeTE9IjE2MS42IiB4Mj0iMjQwIiB5Mj0iMTYxLjYiLz4KICA8L2c+Cjwvc3ZnPgo=";
  const ALL_CSS = "/* === src/styles/tokens.css === */\n/* ==========================================================================\n   我的世界开发者平台 · 四套独立设计语言令牌\n   1. OreUI    (family=oreui)   : Bedrock 官方像素立体风\n   2. 简白     (family=minimal) : 现代极简 SaaS 轻盈几何胶囊风\n   3. 暗黑     (family=minimal) : VS Code Dark Modern 中性炭黑工程风\n   4. 木纹     (family=wood)    : 手绘卡通横向木纹慵懒家居风\n   ========================================================================== */\n\n/* 原皮（暂停美化或未启用主题时）隐私色块首帧默认令牌：基于原站深黑灰表面 #262423 / #171615 精确提亮 5% */\nhtml {\n  --mcdev-privacy-mask: #33312f;\n  --mcdev-privacy-mask-sunken: #242321;\n  --mcdev-privacy-mask-header: #33312f;\n}\n\n/* 1. OreUI（官方 Bedrock 标准风格） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] {\n  color-scheme: dark;\n\n  --mcdev-bg-canvas: #313233;\n  --mcdev-bg-canvas-image: none;\n  --mcdev-bg-sidebar: #313233;\n  --mcdev-bg-sidebar-image: none;\n  --mcdev-bg-header: #e6e8eb;\n  --mcdev-bg-header-image: none;\n  --mcdev-bg-surface: #48494a;\n  --mcdev-bg-surface-image: none;\n  --mcdev-bg-surface-alt: #3c3d3e;\n  --mcdev-bg-surface-hover: #58585a;\n  --mcdev-bg-surface-sunken: #313233;\n  --mcdev-bg-surface-deep: #242425;\n  --mcdev-privacy-mask: #555657;\n  --mcdev-privacy-mask-sunken: #434445;\n  --mcdev-privacy-mask-header: #f4f5f6;\n  --mcdev-bg-overlay: rgba(0, 0, 0, 0.72);\n  --mcdev-loading-bg: rgba(30, 30, 31, 0.62);\n\n  --mcdev-header-text: #1e1e1f;\n  --mcdev-header-text-muted: #58585a;\n  --mcdev-header-shadow: inset 0 2px 0 #ffffff, inset 0 -4px 0 #b1b2b5;\n\n  --mcdev-text-primary: #ffffff;\n  --mcdev-text-secondary: #e6e8eb;\n  --mcdev-text-muted: #b1b2b5;\n  --mcdev-text-disabled: #b1b2b5;\n  --mcdev-text-on-primary: #ffffff;\n  --mcdev-text-on-secondary: #1e1e1f;\n\n  --mcdev-border-strong: #1e1e1f;\n  --mcdev-border-subtle: #313233;\n  --mcdev-border-hairline: rgba(255, 255, 255, 0.14);\n  --mcdev-border-width: 2px;\n  --mcdev-card-border-width: 2px;\n  --mcdev-focus-ring: #ffffff;\n  --mcdev-sort-caret: #9fa1a6;\n\n  --mcdev-primary: #3c8527;\n  --mcdev-primary-hover: #2a641c;\n  --mcdev-primary-active: #1d4d13;\n  --mcdev-primary-shadow: #1d4d13;\n  --mcdev-primary-tint: #6cc349;\n  --mcdev-primary-soft: rgba(108, 195, 73, 0.2);\n  --mcdev-link: #86d562;\n  --mcdev-link-hover: #a9e88c;\n\n  --mcdev-secondary-bg: #d0d1d4;\n  --mcdev-secondary-hover: #b1b2b5;\n  --mcdev-secondary-active: #b1b2b5;\n  --mcdev-secondary-shadow: #58585a;\n  --mcdev-secondary-border: #1e1e1f;\n\n  /* 实心石块禁用态，保证高对比度易读 */\n  --mcdev-disabled-bg: #a4a6ab;\n  --mcdev-disabled-border: #58585a;\n  --mcdev-disabled-text: #2e2f30;\n  --mcdev-disabled-shadow: inset 0 -3px 0 #7a7c80;\n\n  --mcdev-danger: #ca3636;\n  --mcdev-danger-hover: #b52525;\n  --mcdev-danger-active: #8a1818;\n  --mcdev-danger-shadow: #8a1818;\n  --mcdev-danger-text: #ff8a80;\n  --mcdev-warning: #d3791f;\n  --mcdev-warning-text: #ffe866;\n  --mcdev-info: #2e6be5;\n  --mcdev-info-text: #8cb3ff;\n  --mcdev-success-text: #a0e081;\n\n  --mcdev-input-bg: #313233;\n  --mcdev-input-hover-bg: #3b3c3e;\n  --mcdev-input-border: #1e1e1f;\n  --mcdev-input-hover-border: #1e1e1f;\n  --mcdev-input-focus-border: #ffffff;\n  --mcdev-input-shadow: inset 0 4px 0 rgba(0, 0, 0, 0.45), inset 0 -1px 0 rgba(255, 255, 255, 0.08);\n  --mcdev-input-hover-shadow: inset 0 4px 0 rgba(0, 0, 0, 0.4), inset 0 0 0 1px rgba(255, 255, 255, 0.32);\n  --mcdev-input-focus-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.5);\n  --mcdev-placeholder: #b1b2b5;\n\n  --mcdev-select-bg: #d0d1d4;\n  --mcdev-select-hover-bg: #b1b2b5;\n  --mcdev-select-focus-bg: #e6e8eb;\n  --mcdev-select-text: #1e1e1f;\n  --mcdev-select-placeholder: #48494a;\n  --mcdev-select-caret: #1e1e1f;\n  --mcdev-select-border: #1e1e1f;\n  --mcdev-select-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.6), inset -2px 0 0 rgba(255, 255, 255, 0.35);\n  --mcdev-select-hover-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.14);\n  --mcdev-select-focus-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.16);\n  --mcdev-select-pad-bottom: 4px;\n\n  --mcdev-nav-item-bg: transparent;\n  --mcdev-nav-item-hover: #3e3f41;\n  --mcdev-nav-item-active-bg: #48494a;\n  --mcdev-nav-item-active-text: #ffffff;\n  --mcdev-nav-indicator: #6cc349;\n  --mcdev-switch-off-bg: #58585a;\n  --mcdev-tab-bg: #48494a;\n  --mcdev-tab-hover-bg: #58585a;\n  --mcdev-tab-active-bg: #313233;\n  --mcdev-tab-active-text: #ffffff;\n  --mcdev-tab-active-indicator: #ffffff;\n\n  --mcdev-table-header-bg: #3b3c3e;\n  --mcdev-table-header-image: none;\n  --mcdev-table-row-bg: #48494a;\n  --mcdev-table-row-alt-bg: #434445;\n  --mcdev-table-row-hover-bg: #58585a;\n  --mcdev-table-border: #313233;\n\n  --mcdev-radius-sm: 0px;\n  --mcdev-radius-md: 0px;\n  --mcdev-radius-lg: 0px;\n  --mcdev-specular-top: rgba(255, 255, 255, 0.16);\n  --mcdev-specular-bottom: rgba(0, 0, 0, 0.28);\n  --mcdev-card-shadow: inset 2px 2px 0 var(--mcdev-specular-top), inset -2px -2px 0 var(--mcdev-specular-bottom), 0 4px 0 #1e1e1f;\n  --mcdev-dialog-shadow: 0 14px 36px rgba(0, 0, 0, 0.68);\n  --mcdev-btn-bottom-pad: 4px;\n  --mcdev-btn-press-pad: 2px;\n  --mcdev-btn-primary-shadow: inset 0 -4px 0 #1d4d13, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.12);\n  --mcdev-btn-primary-hover-shadow: inset 0 -4px 0 #1d4d13, inset 2px 2px 0 rgba(255, 255, 255, 0.12), inset -2px 0 0 rgba(255, 255, 255, 0.06);\n  --mcdev-btn-primary-active-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.34), inset -2px -2px 0 rgba(255, 255, 255, 0.1);\n  --mcdev-btn-secondary-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.6), inset -2px 0 0 rgba(255, 255, 255, 0.35);\n  --mcdev-btn-secondary-hover-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.14);\n  --mcdev-btn-secondary-active-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.24);\n  --mcdev-btn-danger-shadow: inset 0 -4px 0 #8a1818, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.12);\n  --mcdev-btn-danger-hover-shadow: inset 0 -4px 0 #8a1818, inset 2px 2px 0 rgba(255, 255, 255, 0.12), inset -2px 0 0 rgba(255, 255, 255, 0.06);\n  --mcdev-btn-danger-active-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.34);\n  --mcdev-btn-neutral-shadow: inset 0 -3px 0 #2b2c2d, inset 2px 2px 0 rgba(255, 255, 255, 0.16), inset -2px 0 0 rgba(255, 255, 255, 0.08);\n  --mcdev-btn-neutral-hover-shadow: inset 0 -3px 0 #2b2c2d, inset 2px 2px 0 rgba(255, 255, 255, 0.1), inset -2px 0 0 rgba(255, 255, 255, 0.05);\n\n  --mcdev-scroll-track: #1e1e1f;\n  --mcdev-scroll-thumb: #d0d1d4;\n  --mcdev-scroll-thumb-hover: #ffffff;\n\n  --mc-core-off-black: #313233;\n  --mc-core-rich-black: #1e1e1f;\n  --mc-core-grey-6: #313233;\n  --mc-core-grey-5: #48494a;\n  --mc-core-grey-4: #58585a;\n  --mc-core-grey-3: #b1b2b5;\n  --mc-core-grey-2: #d0d1d4;\n  --mc-core-grey-1: #e6e8eb;\n  --mc-core-green-5: #3c8527;\n  --mc-core-green-6: #2a641c;\n  --mc-core-green-3: #6cc349;\n  --mc-core-green-2: #86d562;\n  --mc-default-focus: #ffffff;\n\n  --mcdev-font-sans: \"Noto Sans SC\", \"Microsoft YaHei UI\", \"Microsoft YaHei\", \"PingFang SC\", system-ui, -apple-system, sans-serif;\n  --mcdev-font-heading: \"MinecraftTen\", \"MinecraftSeven-v2\", \"Noto Sans SC\", \"Microsoft YaHei UI\", sans-serif;\n}\n\n/* 2. 简白（现代极简轻盈几何风：冷雾画布 + 大圆角洁白卡片 + 胶囊标签） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] {\n  color-scheme: light;\n\n  --mcdev-bg-canvas: #edf1f7;\n  --mcdev-bg-canvas-image: none;\n  --mcdev-bg-sidebar: #ffffff;\n  --mcdev-bg-sidebar-image: none;\n  --mcdev-bg-header: #ffffff;\n  --mcdev-bg-header-image: none;\n  --mcdev-bg-surface: #ffffff;\n  --mcdev-bg-surface-image: none;\n  --mcdev-bg-surface-alt: #f4f7fb;\n  --mcdev-bg-surface-hover: #eaf0f8;\n  --mcdev-bg-surface-sunken: #f3f6fa;\n  --mcdev-bg-surface-deep: #e2e8f2;\n  --mcdev-privacy-mask: #f2f2f2;\n  --mcdev-privacy-mask-sunken: #e1e9f3;\n  --mcdev-privacy-mask-header: #f2f2f2;\n  --mcdev-bg-overlay: rgba(15, 23, 42, 0.36);\n  --mcdev-loading-bg: rgba(255, 255, 255, 0.78);\n\n  --mcdev-header-text: #141c27;\n  --mcdev-header-text-muted: #5b697d;\n  --mcdev-header-shadow: 0 1px 0 #dce3ee, 0 4px 12px rgba(15, 23, 42, 0.04);\n\n  --mcdev-text-primary: #141c27;\n  --mcdev-text-secondary: #3c4b60;\n  --mcdev-text-muted: #4c5b70;\n  --mcdev-text-disabled: #556479;\n  --mcdev-text-on-primary: #ffffff;\n  --mcdev-text-on-secondary: #1e293b;\n\n  --mcdev-border-strong: #b6c3d5;\n  --mcdev-border-subtle: #d4deeb;\n  --mcdev-border-hairline: #e4ebf4;\n  --mcdev-border-width: 1px;\n  --mcdev-card-border-width: 1px;\n  --mcdev-focus-ring: rgba(74, 144, 226, 0.26);\n  --mcdev-sort-caret: #96a4b8;\n\n  --mcdev-primary: #4a90e2;\n  --mcdev-primary-hover: #357abd;\n  --mcdev-primary-active: #2a649e;\n  --mcdev-primary-shadow: transparent;\n  --mcdev-primary-tint: #4a90e2;\n  --mcdev-primary-soft: #eaf3fd;\n  --mcdev-link: #2f76c7;\n  --mcdev-link-hover: #1f5da3;\n  --mcdev-accent-shadow: rgba(74, 144, 226, 0.16);\n\n  --mcdev-secondary-bg: #f6f8fc;\n  --mcdev-secondary-hover: #e9eff7;\n  --mcdev-secondary-active: #dbe4f0;\n  --mcdev-secondary-shadow: transparent;\n  --mcdev-secondary-border: #c5d1e1;\n\n  --mcdev-disabled-bg: #edf1f7;\n  --mcdev-disabled-border: #cfd9e7;\n  --mcdev-disabled-text: #5b6b80;\n  --mcdev-disabled-shadow: none;\n\n  --mcdev-danger: #dc2626;\n  --mcdev-danger-hover: #b91c1c;\n  --mcdev-danger-active: #991b1b;\n  --mcdev-danger-shadow: transparent;\n  --mcdev-danger-text: #c81e1e;\n  --mcdev-warning: #d97706;\n  --mcdev-warning-text: #b45309;\n  --mcdev-info: #2563eb;\n  --mcdev-info-text: #1d4ed8;\n  --mcdev-success-text: #2f76c7;\n\n  --mcdev-input-bg: #ffffff;\n  --mcdev-input-hover-bg: #fafcfe;\n  --mcdev-input-border: #c2cedf;\n  --mcdev-input-hover-border: #8da0ba;\n  --mcdev-input-focus-border: #4a90e2;\n  --mcdev-input-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  --mcdev-input-hover-shadow: 0 1px 3px rgba(15, 23, 42, 0.07);\n  --mcdev-input-focus-shadow: 0 0 0 3px rgba(74, 144, 226, 0.16);\n  --mcdev-placeholder: #7a8a9e;\n\n  --mcdev-select-bg: #ffffff;\n  --mcdev-select-hover-bg: #f6f9fd;\n  --mcdev-select-focus-bg: #ffffff;\n  --mcdev-select-text: #141c27;\n  --mcdev-select-placeholder: #7a8a9e;\n  --mcdev-select-caret: #4b5b71;\n  --mcdev-select-border: #c2cedf;\n  --mcdev-select-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  --mcdev-select-hover-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);\n  --mcdev-select-focus-shadow: 0 0 0 3px rgba(74, 144, 226, 0.16);\n  --mcdev-select-pad-bottom: 0px;\n\n  --mcdev-nav-item-bg: transparent;\n  --mcdev-nav-item-hover: #f1f5fa;\n  --mcdev-nav-item-active-bg: #eaf3fd;\n  --mcdev-nav-item-active-border: #bfd9f8;\n  --mcdev-nav-item-active-text: #245ea3;\n  --mcdev-nav-indicator: #4a90e2;\n  --mcdev-switch-off-bg: #cbd5e1;\n  --mcdev-tab-bg: #e6ecf4;\n  --mcdev-tab-hover-bg: #dce4f0;\n  --mcdev-tab-active-bg: #ffffff;\n  --mcdev-tab-active-text: #245ea3;\n  --mcdev-tab-active-indicator: #4a90e2;\n\n  --mcdev-table-header-bg: #f5f8fc;\n  --mcdev-table-header-image: none;\n  --mcdev-table-row-bg: #ffffff;\n  --mcdev-table-row-alt-bg: #fafcff;\n  --mcdev-table-row-hover-bg: #f0f6fe;\n  --mcdev-table-border: #e3eaf3;\n\n  --mcdev-radius-sm: 6px;\n  --mcdev-radius-md: 9px;\n  --mcdev-radius-lg: 14px;\n  --mcdev-specular-top: transparent;\n  --mcdev-specular-bottom: transparent;\n  --mcdev-card-shadow: 0 4px 14px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.04);\n  --mcdev-dialog-shadow: 0 20px 48px rgba(15, 23, 42, 0.16);\n  --mcdev-btn-bottom-pad: 0px;\n  --mcdev-btn-press-pad: 0px;\n  --mcdev-btn-primary-shadow: 0 2px 6px rgba(74, 144, 226, 0.26);\n  --mcdev-btn-primary-hover-shadow: 0 4px 12px rgba(53, 122, 189, 0.30);\n  --mcdev-btn-primary-active-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);\n  --mcdev-btn-secondary-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  --mcdev-btn-secondary-hover-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);\n  --mcdev-btn-secondary-active-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.12);\n  --mcdev-btn-danger-shadow: 0 2px 6px rgba(220, 38, 38, 0.2);\n  --mcdev-btn-danger-hover-shadow: 0 4px 10px rgba(185, 28, 28, 0.25);\n  --mcdev-btn-danger-active-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.2);\n  --mcdev-btn-neutral-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  --mcdev-btn-neutral-hover-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);\n\n  --mcdev-scroll-track: #edf1f7;\n  --mcdev-scroll-thumb: #c0ccdc;\n  --mcdev-scroll-thumb-hover: #96a8c0;\n\n  --mc-core-off-black: #ffffff;\n  --mc-core-rich-black: #141c27;\n  --mc-core-grey-6: #ffffff;\n  --mc-core-grey-5: #edf1f7;\n  --mc-core-grey-4: #d4deeb;\n  --mc-core-grey-3: #64748b;\n  --mc-core-grey-2: #435165;\n  --mc-core-grey-1: #141c27;\n  --mc-default-focus: #4a90e2;\n\n  --mcdev-font-sans: \"Inter\", \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, -apple-system, sans-serif;\n  --mcdev-font-heading: \"Inter\", \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, sans-serif;\n}\n\n/* 3. 暗黑（参考 VS Code Dark Modern：中性炭黑灰 0 偏蓝 + 锐利工程风 + VS Code 蓝） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] {\n  color-scheme: dark;\n\n  --mcdev-bg-canvas: #1f1f1f;\n  --mcdev-bg-canvas-image: none;\n  --mcdev-bg-sidebar: #252526;\n  --mcdev-bg-sidebar-image: none;\n  --mcdev-bg-header: #252526;\n  --mcdev-bg-header-image: none;\n  --mcdev-bg-surface: #252526;\n  --mcdev-bg-surface-image: none;\n  --mcdev-bg-surface-alt: #2b2b2c;\n  --mcdev-bg-surface-hover: #2f2f31;\n  --mcdev-bg-surface-sunken: #1e1e1e;\n  --mcdev-bg-surface-deep: #141414;\n  --mcdev-privacy-mask: #323233;\n  --mcdev-privacy-mask-sunken: #2b2b2b;\n  --mcdev-privacy-mask-header: #323233;\n  --mcdev-bg-overlay: rgba(0, 0, 0, 0.65);\n  --mcdev-loading-bg: rgba(24, 24, 24, 0.72);\n\n  --mcdev-header-text: #cccccc;\n  --mcdev-header-text-muted: #9d9d9d;\n  --mcdev-header-shadow: none;\n\n  --mcdev-text-primary: #e4e4e4;\n  --mcdev-text-secondary: #bbbbbb;\n  --mcdev-text-muted: #969696;\n  --mcdev-text-disabled: #929292;\n  --mcdev-text-on-primary: #ffffff;\n  --mcdev-text-on-secondary: #e2e2e2;\n\n  --mcdev-border-strong: #454545;\n  --mcdev-border-subtle: #333333;\n  --mcdev-border-hairline: rgba(255, 255, 255, 0.08);\n  --mcdev-border-width: 1px;\n  --mcdev-card-border-width: 1px;\n  --mcdev-focus-ring: #0078d4;\n  --mcdev-sort-caret: #7a7a7a;\n\n  --mcdev-primary: #0078d4;\n  --mcdev-primary-hover: #026ec1;\n  --mcdev-primary-active: #005a9e;\n  --mcdev-primary-shadow: transparent;\n  --mcdev-primary-tint: #3794ff;\n  --mcdev-primary-soft: rgba(0, 120, 212, 0.22);\n  --mcdev-link: #5cb3ff;\n  --mcdev-link-hover: #85c6ff;\n  --mcdev-accent-shadow: rgba(0, 120, 212, 0.22);\n\n  --mcdev-secondary-bg: #313131;\n  --mcdev-secondary-hover: #3c3c3c;\n  --mcdev-secondary-active: #282828;\n  --mcdev-secondary-shadow: transparent;\n  --mcdev-secondary-border: #474747;\n\n  --mcdev-disabled-bg: #262626;\n  --mcdev-disabled-border: #3a3a3a;\n  --mcdev-disabled-text: #9a9a9a;\n  --mcdev-disabled-shadow: none;\n\n  --mcdev-danger: #c72e2e;\n  --mcdev-danger-hover: #dc3a3a;\n  --mcdev-danger-active: #a32222;\n  --mcdev-danger-shadow: transparent;\n  --mcdev-danger-text: #f48771;\n  --mcdev-warning: #cca700;\n  --mcdev-warning-text: #e2c08d;\n  --mcdev-info: #0078d4;\n  --mcdev-info-text: #4daafc;\n  --mcdev-success-text: #4daafc;\n\n  --mcdev-input-bg: #313131;\n  --mcdev-input-hover-bg: #363636;\n  --mcdev-input-border: #3c3c3c;\n  --mcdev-input-hover-border: #555555;\n  --mcdev-input-focus-border: #0078d4;\n  --mcdev-input-shadow: none;\n  --mcdev-input-hover-shadow: none;\n  --mcdev-input-focus-shadow: 0 0 0 1px #0078d4;\n  --mcdev-placeholder: #8e8e8e;\n\n  --mcdev-select-bg: #313131;\n  --mcdev-select-hover-bg: #383838;\n  --mcdev-select-focus-bg: #2c2c2c;\n  --mcdev-select-text: #e4e4e4;\n  --mcdev-select-placeholder: #969696;\n  --mcdev-select-caret: #c5c5c5;\n  --mcdev-select-border: #424242;\n  --mcdev-select-shadow: none;\n  --mcdev-select-hover-shadow: none;\n  --mcdev-select-focus-shadow: 0 0 0 1px #0078d4;\n  --mcdev-select-pad-bottom: 0px;\n\n  --mcdev-nav-item-bg: transparent;\n  --mcdev-nav-item-hover: #2f3133;\n  --mcdev-nav-item-active-bg: #37373d;\n  --mcdev-nav-item-active-text: #ffffff;\n  --mcdev-nav-indicator: #0078d4;\n  --mcdev-switch-off-bg: #454545;\n  --mcdev-tab-bg: #2d2d2d;\n  --mcdev-tab-hover-bg: #353535;\n  --mcdev-tab-active-bg: #1f1f1f;\n  --mcdev-tab-active-text: #ffffff;\n  --mcdev-tab-active-indicator: #0078d4;\n\n  --mcdev-table-header-bg: #2b2b2c;\n  --mcdev-table-header-image: none;\n  --mcdev-table-row-bg: #252526;\n  --mcdev-table-row-alt-bg: #282829;\n  --mcdev-table-row-hover-bg: #2a2d2e;\n  --mcdev-table-border: #333333;\n\n  --mcdev-radius-sm: 2px;\n  --mcdev-radius-md: 4px;\n  --mcdev-radius-lg: 5px;\n  --mcdev-specular-top: transparent;\n  --mcdev-specular-bottom: transparent;\n  --mcdev-card-shadow: none;\n  --mcdev-dialog-shadow: 0 12px 36px rgba(0, 0, 0, 0.56);\n  --mcdev-btn-bottom-pad: 0px;\n  --mcdev-btn-press-pad: 0px;\n  --mcdev-btn-primary-shadow: none;\n  --mcdev-btn-primary-hover-shadow: none;\n  --mcdev-btn-primary-active-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);\n  --mcdev-btn-secondary-shadow: none;\n  --mcdev-btn-secondary-hover-shadow: none;\n  --mcdev-btn-secondary-active-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);\n  --mcdev-btn-danger-shadow: none;\n  --mcdev-btn-danger-hover-shadow: none;\n  --mcdev-btn-danger-active-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);\n  --mcdev-btn-neutral-shadow: none;\n  --mcdev-btn-neutral-hover-shadow: none;\n\n  --mcdev-scroll-track: #1b1b1b;\n  --mcdev-scroll-thumb: #424242;\n  --mcdev-scroll-thumb-hover: #585858;\n\n  --mc-core-off-black: #1f1f1f;\n  --mc-core-rich-black: #181818;\n  --mc-core-grey-6: #252526;\n  --mc-core-grey-5: #2b2b2c;\n  --mc-core-grey-4: #3c3c3c;\n  --mc-core-grey-3: #bbbbbb;\n  --mc-core-grey-2: #d8d8d8;\n  --mc-core-grey-1: #e4e4e4;\n  --mc-core-green-5: #0078d4;\n  --mc-core-green-6: #0065b3;\n  --mc-core-green-3: #3794ff;\n  --mc-core-green-2: #4daafc;\n  --mc-default-focus: #0078d4;\n\n  --mcdev-font-sans: \"Segoe UI\", \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, sans-serif;\n  --mcdev-font-heading: \"Segoe UI\", \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, sans-serif;\n}\n\n/* 4. 木纹（手绘卡通木纹慵懒家居风：横向卡通木纹侧栏 + 干净暖奶油纯色画布 + 棉麻暖白卡片 + 扁平纯色按键） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] {\n  color-scheme: light;\n\n  /* 仅侧边栏与屋檐装饰使用横向手绘卡通木纹，主画布与按钮保持干净纯色 */\n  --mcdev-bg-canvas: #f6f0e4;\n  --mcdev-bg-canvas-image: none;\n  --mcdev-bg-sidebar: #e6cda6;\n  --mcdev-bg-sidebar-image: var(--mcdev-wood-cartoon-tex);\n  --mcdev-bg-header: #fcf8f0;\n  --mcdev-bg-header-image: none;\n  --mcdev-bg-surface: #fffdf9;\n  --mcdev-bg-surface-image: none;\n  --mcdev-bg-surface-alt: #f6efe2;\n  --mcdev-bg-surface-hover: #efe4d2;\n  --mcdev-bg-surface-sunken: #f4ece0;\n  --mcdev-bg-surface-deep: #eadec9;\n  --mcdev-privacy-mask: #fff5e0;\n  --mcdev-privacy-mask-sunken: #fbf8f3;\n  --mcdev-privacy-mask-header: #f8eedb;\n  --mcdev-bg-overlay: rgba(58, 40, 22, 0.36);\n  --mcdev-loading-bg: rgba(255, 253, 249, 0.84);\n\n  --mcdev-header-text: #3d2a1b;\n  --mcdev-header-text-muted: #705844;\n  --mcdev-header-shadow: 0 2px 10px rgba(92, 64, 34, 0.05);\n\n  --mcdev-text-primary: #3d2a1b;\n  --mcdev-text-secondary: #5e4735;\n  --mcdev-text-muted: #745d49;\n  --mcdev-text-disabled: #7a6653;\n  --mcdev-text-on-primary: #fffaf2;\n  --mcdev-text-on-secondary: #402c1c;\n\n  --mcdev-border-strong: #d4be9f;\n  --mcdev-border-subtle: #e4d5be;\n  --mcdev-border-hairline: rgba(128, 92, 56, 0.13);\n  --mcdev-border-width: 1px;\n  --mcdev-card-border-width: 1px;\n  --mcdev-focus-ring: rgba(154, 99, 56, 0.28);\n  --mcdev-sort-caret: #a38c74;\n\n  /* 温暖焦糖栗子扁平纯色主按钮（零木纹、零渐变、对暖奶白字对比度 > 5.3） */\n  --mcdev-primary: #945d32;\n  --mcdev-primary-hover: #7f4e28;\n  --mcdev-primary-active: #6b401f;\n  --mcdev-primary-shadow: transparent;\n  --mcdev-primary-tint: #a86d3e;\n  --mcdev-primary-soft: rgba(148, 93, 50, 0.12);\n  --mcdev-link: #855129;\n  --mcdev-link-hover: #5e3719;\n\n  /* 干净暖燕麦奶油扁平纯色次级按钮（零木纹、零微拟态） */\n  --mcdev-secondary-bg: #f4eadb;\n  --mcdev-secondary-hover: #ecdec9;\n  --mcdev-secondary-active: #e2d0b5;\n  --mcdev-secondary-shadow: transparent;\n  --mcdev-secondary-border: #d9c3a5;\n\n  --mcdev-disabled-bg: #efe6d8;\n  --mcdev-disabled-border: #dfd1bd;\n  --mcdev-disabled-text: #725e4c;\n  --mcdev-disabled-shadow: none;\n\n  --mcdev-danger: #c44a3d;\n  --mcdev-danger-hover: #aa3c30;\n  --mcdev-danger-active: #8f3025;\n  --mcdev-danger-shadow: transparent;\n  --mcdev-danger-text: #b33d30;\n  --mcdev-warning: #c27b25;\n  --mcdev-warning-text: #8f5512;\n  --mcdev-info: #487399;\n  --mcdev-info-text: #355b7d;\n  --mcdev-success-text: #855129;\n\n  /* 干净棉麻暖白输入框 */\n  --mcdev-input-bg: #fffdf9;\n  --mcdev-input-hover-bg: #ffffff;\n  --mcdev-input-border: #dccab0;\n  --mcdev-input-hover-border: #bfa380;\n  --mcdev-input-focus-border: #945d32;\n  --mcdev-input-shadow: none;\n  --mcdev-input-hover-shadow: none;\n  --mcdev-input-focus-shadow: 0 0 0 3px rgba(148, 93, 50, 0.14);\n  --mcdev-placeholder: #947e68;\n\n  /* 柔和燕麦下拉选择框 */\n  --mcdev-select-bg: #fcf8f0;\n  --mcdev-select-hover-bg: #f6efe2;\n  --mcdev-select-focus-bg: #fffdf9;\n  --mcdev-select-text: #3d2a1b;\n  --mcdev-select-placeholder: #826b55;\n  --mcdev-select-caret: #634b37;\n  --mcdev-select-border: #dccab0;\n  --mcdev-select-shadow: none;\n  --mcdev-select-hover-shadow: none;\n  --mcdev-select-focus-shadow: 0 0 0 3px rgba(148, 93, 50, 0.14);\n  --mcdev-select-pad-bottom: 0px;\n\n  --mcdev-nav-item-bg: transparent;\n  --mcdev-nav-item-hover: rgba(255, 253, 249, 0.52);\n  --mcdev-nav-item-active-bg: #fffdf9;\n  --mcdev-nav-item-active-text: #804d26;\n  --mcdev-nav-indicator: #945d32;\n  --mcdev-switch-off-bg: #d1bda1;\n  --mcdev-tab-bg: #f3e8d7;\n  --mcdev-tab-hover-bg: #eadbc4;\n  --mcdev-tab-active-bg: #945d32;\n  --mcdev-tab-active-text: #fffaf2;\n  --mcdev-tab-active-indicator: #945d32;\n\n  /* 表头与卡片头：清爽浅蜂蜜奶油纯色（无杂乱纹路） */\n  --mcdev-table-header-bg: #f5ecdc;\n  --mcdev-table-header-image: none;\n  --mcdev-table-row-bg: #fffdf9;\n  --mcdev-table-row-alt-bg: #faf5ec;\n  --mcdev-table-row-hover-bg: #f3e9d9;\n  --mcdev-table-border: #ebe0cf;\n\n  /* 慵懒圆润家居大圆角 + 轻柔单向落地影（零微拟态、零立体厚底） */\n  --mcdev-radius-sm: 8px;\n  --mcdev-radius-md: 12px;\n  --mcdev-radius-lg: 16px;\n  --mcdev-specular-top: transparent;\n  --mcdev-specular-bottom: transparent;\n  --mcdev-card-shadow: 0 5px 18px rgba(96, 68, 36, 0.06);\n  --mcdev-dialog-shadow: 0 18px 42px rgba(58, 40, 22, 0.16);\n  --mcdev-btn-bottom-pad: 0px;\n  --mcdev-btn-press-pad: 0px;\n  --mcdev-btn-primary-shadow: none;\n  --mcdev-btn-primary-hover-shadow: none;\n  --mcdev-btn-primary-active-shadow: none;\n  --mcdev-btn-secondary-shadow: none;\n  --mcdev-btn-secondary-hover-shadow: none;\n  --mcdev-btn-secondary-active-shadow: none;\n  --mcdev-btn-danger-shadow: none;\n  --mcdev-btn-danger-hover-shadow: none;\n  --mcdev-btn-danger-active-shadow: none;\n  --mcdev-btn-neutral-shadow: none;\n  --mcdev-btn-neutral-hover-shadow: none;\n\n  --mcdev-scroll-track: #f1e8d8;\n  --mcdev-scroll-thumb: #cdb696;\n  --mcdev-scroll-thumb-hover: #b39672;\n\n  --mc-core-off-black: #fffdf9;\n  --mc-core-rich-black: #3d2a1b;\n  --mc-core-grey-6: #fffdf9;\n  --mc-core-grey-5: #f6f0e4;\n  --mc-core-grey-4: #e4d5be;\n  --mc-core-grey-3: #745d49;\n  --mc-core-grey-2: #5e4735;\n  --mc-core-grey-1: #3d2a1b;\n  --mc-core-green-5: #945d32;\n  --mc-core-green-6: #7f4e28;\n  --mc-core-green-3: #a86d3e;\n  --mc-core-green-2: #bc8254;\n  --mc-default-focus: #945d32;\n\n  --mcdev-font-sans: \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, -apple-system, sans-serif;\n  --mcdev-font-heading: \"Noto Sans SC\", \"Microsoft YaHei UI\", \"PingFang SC\", system-ui, sans-serif;\n}\n\n\n/* === src/styles/base.css === */\n/* ==========================================================================\n   全局基础框架：画布、排版、滚动条、四套独立侧栏、顶栏、页脚与图标适配\n   ========================================================================== */\n\nhtml[data-mcdev-enabled=\"true\"],\nhtml[data-mcdev-enabled=\"true\"] body {\n  background-color: var(--mcdev-bg-canvas) !important;\n  background-image: var(--mcdev-bg-canvas-image, none) !important;\n  color: var(--mcdev-text-primary) !important;\n  font-family: var(--mcdev-font-sans) !important;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\nhtml[data-mcdev-enabled=\"true\"] #app,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper,\nhtml[data-mcdev-enabled=\"true\"] .main-container {\n  background-color: var(--mcdev-bg-canvas) !important;\n  background-image: var(--mcdev-bg-canvas-image, none) !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper .main-container .app-main-container,\nhtml[data-mcdev-enabled=\"true\"] .app-main {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n  padding: 18px 20px 28px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Bg_Core__off-black,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Legends,\nhtml[data-mcdev-enabled=\"true\"] .MC_TabsA {\n  background-color: transparent !important;\n  background-image: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] ::placeholder,\nhtml[data-mcdev-enabled=\"true\"] ::-webkit-input-placeholder,\nhtml[data-mcdev-enabled=\"true\"] .el-input .el-input__inner::-webkit-input-placeholder,\nhtml[data-mcdev-enabled=\"true\"] .autoTableStyle .el-input .el-input__inner::-webkit-input-placeholder {\n  color: var(--mcdev-placeholder) !important;\n  opacity: 1 !important;\n  font-family: var(--mcdev-font-sans) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] a:link,\nhtml[data-mcdev-enabled=\"true\"] a:visited {\n  color: var(--mcdev-link);\n}\n\nhtml[data-mcdev-enabled=\"true\"] a:hover,\nhtml[data-mcdev-enabled=\"true\"] a:active {\n  color: var(--mcdev-link-hover);\n}\n\n/* 全站正文/弹窗/富文本/页脚文档链接统一跟随主题链接色，彻底清除原站各页 scoped 绿字链接（如《整合包概览》、邮件正文、下载说明等） */\nhtml[data-mcdev-enabled=\"true\"] .app-main a:not(.el-button):not(.MC_Button_Primary):not(.day):not(.head-title):not(.icp):not(.underage):not(.tab-item):not(.MC_linkListC_tile):not(.router-link-exact-active),\nhtml[data-mcdev-enabled=\"true\"] .el-dialog a:not(.el-button):not(.MC_Button_Primary),\nhtml[data-mcdev-enabled=\"true\"] .el-drawer a:not(.el-button):not(.MC_Button_Primary),\nhtml[data-mcdev-enabled=\"true\"] .paragraphs a:link,\nhtml[data-mcdev-enabled=\"true\"] .paragraphs a:visited,\nhtml[data-mcdev-enabled=\"true\"] .download a,\nhtml[data-mcdev-enabled=\"true\"] .footer .notice_wrap a,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow a {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main a:not(.el-button):not(.MC_Button_Primary):not(.day):not(.head-title):not(.icp):not(.underage):not(.tab-item):not(.MC_linkListC_tile):not(.router-link-exact-active):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog a:not(.el-button):not(.MC_Button_Primary):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer a:not(.el-button):not(.MC_Button_Primary):hover,\nhtml[data-mcdev-enabled=\"true\"] .paragraphs a:hover,\nhtml[data-mcdev-enabled=\"true\"] .paragraphs a:active,\nhtml[data-mcdev-enabled=\"true\"] .download a:hover,\nhtml[data-mcdev-enabled=\"true\"] .footer .notice_wrap a:hover,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow a:hover {\n  color: var(--mcdev-link-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .color1,\nhtml[data-mcdev-enabled=\"true\"] .c_White {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .color2,\nhtml[data-mcdev-enabled=\"true\"] .color3,\nhtml[data-mcdev-enabled=\"true\"] .white_second {\n  color: var(--mcdev-text-muted) !important;\n  opacity: 1 !important;\n}\n\n/* 全面接管原站残留的所有绿色工具类、审核项名、价格提示、步骤条成功态与成功提示条 */\nhtml[data-mcdev-enabled=\"true\"] .common-text-green,\nhtml[data-mcdev-enabled=\"true\"] .c_Green,\nhtml[data-mcdev-enabled=\"true\"] .pass-text,\nhtml[data-mcdev-enabled=\"true\"] .money,\nhtml[data-mcdev-enabled=\"true\"] .prompt .price,\nhtml[data-mcdev-enabled=\"true\"] .price .el-icon-caret-top,\nhtml[data-mcdev-enabled=\"true\"] .upload-text,\nhtml[data-mcdev-enabled=\"true\"] .upload-text:link,\nhtml[data-mcdev-enabled=\"true\"] .upload-text:visited,\nhtml[data-mcdev-enabled=\"true\"] .audit-item-name,\nhtml[data-mcdev-enabled=\"true\"] .el-link.el-link--success,\nhtml[data-mcdev-enabled=\"true\"] .base-step .base-step-item.step-process .step-main .baseStep-title,\nhtml[data-mcdev-enabled=\"true\"] .base-step .base-step-item.step-success .step-main .baseStep-title,\nhtml[data-mcdev-enabled=\"true\"] .el-step__head.is-success,\nhtml[data-mcdev-enabled=\"true\"] .el-step__title.is-success,\nhtml[data-mcdev-enabled=\"true\"] .el-step__description.is-success,\nhtml[data-mcdev-enabled=\"true\"] .el-progress.is-success .el-progress__text,\nhtml[data-mcdev-enabled=\"true\"] .el-alert--success.is-light,\nhtml[data-mcdev-enabled=\"true\"] .el-alert--success.is-light .el-alert__description,\nhtml[data-mcdev-enabled=\"true\"] .a_Green:link,\nhtml[data-mcdev-enabled=\"true\"] .a_Green:visited {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tab-bubble-active,\nhtml[data-mcdev-enabled=\"true\"] .tab-bubble-active:not(.nohover):hover {\n  background-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .a_Green:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-link.el-link--success:hover {\n  color: var(--mcdev-link-hover) !important;\n  text-decoration: underline !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .common-text-red,\nhtml[data-mcdev-enabled=\"true\"] .reject-text,\nhtml[data-mcdev-enabled=\"true\"] .text-red,\nhtml[data-mcdev-enabled=\"true\"] .c_Red {\n  color: var(--mcdev-danger-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] input,\nhtml[data-mcdev-enabled=\"true\"] textarea {\n  caret-color: var(--mcdev-primary-tint);\n}\n\n/* --------------------------------------------------------------------------\n   滚动条\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar {\n  width: 8px !important;\n  height: 8px !important;\n  background-color: var(--mcdev-scroll-track) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar-track {\n  background-color: var(--mcdev-scroll-track) !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar-thumb {\n  background-color: var(--mcdev-scroll-thumb) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: none !important;\n  border: 1px solid transparent;\n}\n\nhtml[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar-thumb:hover {\n  background-color: var(--mcdev-scroll-thumb-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar {\n  width: 10px !important;\n  height: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar-track {\n  background-color: #242425 !important;\n  border-left: 2px solid #1e1e1f !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar-thumb {\n  background-color: #d0d1d4 !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 1px 1px 0 #ffffff, inset -1px -1px 0 #8c8d90 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar-thumb:hover {\n  background-color: #e6e8eb !important;\n}\n\n/* --------------------------------------------------------------------------\n   左侧边栏（Logo 区与顶栏无缝贯通 + 四套独立对称导航结构）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] #app .sidebar-container {\n  background-color: var(--mcdev-bg-sidebar) !important;\n  background-image: var(--mcdev-bg-sidebar-image, none) !important;\n  border-right: none !important;\n  box-shadow: none !important;\n}\n\n/* 右侧分隔线仅作用于 Logo 栏下方导航滚动区，移除左上角 Logo 与顶栏之间的竖线 */\nhtml[data-mcdev-enabled=\"true\"] #app .sidebar-container > .el-scrollbar {\n  border-right: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] #app .sidebar-container > .el-scrollbar {\n  border-right-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] #app .sidebar-container {\n  background-size: 240px 240px !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] #app .sidebar-container > .el-scrollbar {\n  border-right: 1.5px solid #c9a676 !important;\n  box-shadow: 2px 0 12px rgba(96, 68, 36, 0.06) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-logo-container {\n  background-color: var(--mcdev-bg-header) !important;\n  background-image: var(--mcdev-bg-header-image, none) !important;\n  box-shadow: var(--mcdev-header-shadow) !important;\n  border-right: none !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .sidebar-logo-container,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .sidebar-logo-container {\n  border-bottom-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .sidebar-logo-container {\n  background-color: var(--mcdev-bg-header) !important;\n  background-image: none !important;\n  border-bottom: 1.5px solid #dfd0b8 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-logo-container .sidebar-logo,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .sidebar-logo-container .sidebar-logo {\n  filter: drop-shadow(0 1px 2px rgba(20, 20, 22, 0.3));\n}\n\n/* 彻底清除原站 .source-item 固定 224px 与嵌套左右留白，确保各主题左右间距绝对对称准确 */\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .el-scrollbar__view,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .menu-content,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .source-item,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .child,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .child .child-item {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .scrollbar-wrapper.el-scrollbar__wrap {\n  margin-right: 0 !important;\n  overflow-x: hidden !important;\n  scrollbar-width: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .scrollbar-wrapper.el-scrollbar__wrap::-webkit-scrollbar {\n  display: none !important;\n  width: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu {\n  background-color: transparent !important;\n  color: var(--mcdev-text-secondary) !important;\n  padding: 6px 0 24px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources {\n  padding: 8px 0 !important;\n  border-bottom: 1px solid var(--mcdev-border-hairline) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources:last-child {\n  border-bottom: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .child .child-item {\n  height: auto !important;\n  margin: 0 !important;\n}\n\n/* 通用侧栏项基础规则（强制消除原站绿色 outline） */\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .source-child {\n  position: relative !important;\n  display: flex !important;\n  align-items: center !important;\n  height: 40px !important;\n  min-height: 40px !important;\n  line-height: 1.25 !important;\n  color: var(--mcdev-text-secondary) !important;\n  background: var(--mcdev-nav-item-bg) !important;\n  border: 1px solid transparent !important;\n  outline: none !important;\n  box-shadow: none !important;\n  font-size: 13.5px !important;\n  font-weight: 500 !important;\n  text-align: left !important;\n  justify-content: flex-start !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  box-sizing: border-box !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .MC_Tabs_tablist_tab > *,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .source-child > * {\n  padding-left: 0 !important;\n  margin-left: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .MC_Tabs_tablist_tab::before,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .MC_Tabs_tablist_tab::after {\n  display: none !important;\n  content: none !important;\n}\n\n/* [主题侧栏 1] OreUI：1:1 还原 bedrock/AdvancedTab 全宽无缝凹凸斜切菜单 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .menu .source .sources {\n  padding: 5px 0 !important;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.35) !important;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .source-child {\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 16px 0 20px !important;\n  height: 44px !important;\n  min-height: 44px !important;\n  border-radius: 0 !important;\n  border: none !important;\n  border-top: 2px solid transparent !important;\n  border-bottom: 2px solid transparent !important;\n  background-color: transparent !important;\n  color: #e6e8eb !important;\n  font-size: 13.5px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .MC_Tabs_tablist_tab:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .source-child:hover {\n  background-color: #3e3f41 !important;\n  color: #ffffff !important;\n  border-top: 2px solid rgba(255, 255, 255, 0.14) !important;\n  border-bottom: 2px solid rgba(0, 0, 0, 0.42) !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .source-item.active > .child .child-item.active .source-child,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .MC_Tabs_tablist_tab.active {\n  background-color: #48494a !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  border-top: 2px solid rgba(0, 0, 0, 0.45) !important;\n  border-bottom: 2px solid rgba(255, 255, 255, 0.15) !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .child-item.active .MC_Tabs_tablist_tab:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"]:hover {\n  background-color: #525355 !important;\n}\n\n/* [主题侧栏 2] 简白：左右严格对称 12px 留白的柔和浅绿胶囊 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .source-child {\n  width: calc(100% - 24px) !important;\n  margin: 3px 12px !important;\n  padding: 0 12px !important;\n  height: 38px !important;\n  min-height: 38px !important;\n  font-size: 13px !important;\n  border-radius: 10px !important;\n  border: 1px solid transparent !important;\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .MC_Tabs_tablist_tab:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .source-child:hover {\n  background-color: var(--mcdev-nav-item-hover) !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .source-item.active > .child .child-item.active .source-child,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .sidebar-container .MC_Tabs_tablist_tab.active {\n  background-color: var(--mcdev-nav-item-active-bg) !important;\n  color: var(--mcdev-nav-item-active-text) !important;\n  font-weight: 700 !important;\n  border-color: var(--mcdev-nav-item-active-border, #bfd9f8) !important;\n  box-shadow: 0 1px 3px var(--mcdev-accent-shadow, rgba(74, 144, 226, 0.14)) !important;\n}\n\n/* [主题侧栏 3] 暗黑：VS Code Explorer 全宽无缝窄行 + 紧贴左缘 3px 科技蓝条 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .source-child {\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 14px 0 20px !important;\n  height: 36px !important;\n  min-height: 36px !important;\n  border-radius: 0 !important;\n  border: none !important;\n  color: #cccccc !important;\n  font-size: 13px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .MC_Tabs_tablist_tab:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .source-child:hover {\n  background-color: #2a2d2e !important;\n  color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .source-item.active > .child .child-item.active .source-child,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .sidebar-container .MC_Tabs_tablist_tab.active {\n  background-color: #37373d !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  box-shadow: inset 3px 0 0 0 var(--mcdev-nav-indicator) !important;\n}\n\n/* [主题侧栏 4] 木纹：左右严格对称 12px 留白 + 极简木板轻凹槽选定效果（无圆点） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .menu .source .sources {\n  padding: 9px 0 !important;\n  border-bottom: 1.5px dashed rgba(132, 92, 48, 0.28) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .source-child {\n  width: calc(100% - 24px) !important;\n  margin: 4px 12px !important;\n  padding: 0 14px !important;\n  height: 39px !important;\n  min-height: 39px !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  color: #3d2817 !important;\n  border-radius: 10px !important;\n  border: 1px solid transparent !important;\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .MC_Tabs_tablist_tab:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .source-child:hover {\n  background: rgba(116, 74, 34, 0.1) !important;\n  color: #2b1a0c !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .source-item.active > .child .child-item.active .source-child,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .sidebar-container .MC_Tabs_tablist_tab.active {\n  background: rgba(116, 74, 34, 0.22) !important;\n  color: #2c190b !important;\n  font-weight: 700 !important;\n  border: 1px solid rgba(108, 70, 34, 0.32) !important;\n  border-top-color: rgba(88, 54, 22, 0.44) !important;\n  box-shadow: inset 0 2px 4px rgba(84, 52, 22, 0.2), inset 0 1px 1px rgba(84, 52, 22, 0.12) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .MC_Tabs_tablist_tab:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .source-child:focus-visible {\n  outline: 2px solid var(--mcdev-focus-ring) !important;\n  outline-offset: -2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .source-item.active,\nhtml[data-mcdev-enabled=\"true\"] .sidebar-container .menu .source .sources .source-item:hover {\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* --------------------------------------------------------------------------\n   顶部导航栏（Navbar）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .navbar {\n  background-color: var(--mcdev-bg-header) !important;\n  background-image: var(--mcdev-bg-header-image, none) !important;\n  color: var(--mcdev-header-text) !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-header-shadow) !important;\n  padding: 0 20px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .navbar,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .navbar {\n  border-bottom-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .navbar-title {\n  color: var(--mcdev-header-text) !important;\n  font-size: 16px !important;\n  font-weight: 700 !important;\n  letter-spacing: 0.02em;\n  line-height: 60px !important;\n  padding-left: 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-pixel-font=\"true\"] .navbar .navbar-title {\n  font-family: var(--mcdev-font-heading) !important;\n  letter-spacing: 0.05em;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .menu-item {\n  color: var(--mcdev-header-text) !important;\n  font-size: 13.5px !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .menu-button {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px;\n  width: auto !important;\n  min-width: 116px;\n  height: 38px !important;\n  line-height: 1 !important;\n  padding: 0 15px var(--mcdev-btn-bottom-pad) !important;\n  background: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.1s ease, color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .navbar .right-menu .menu-button {\n  border-radius: 999px !important;\n  padding: 0 16px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .navbar {\n  border-bottom: 1.5px solid #dfd0b8 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .menu-button:hover {\n  background: var(--mcdev-secondary-hover) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border-color: var(--mcdev-secondary-border) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .navbar .right-menu .menu-button:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .navbar .right-menu .menu-button:hover {\n  border-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .menu-button:active {\n  background: var(--mcdev-secondary-active) !important;\n  box-shadow: var(--mcdev-btn-secondary-active-shadow) !important;\n  padding-bottom: 0 !important;\n  padding-top: var(--mcdev-btn-press-pad) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .mail .icon_mail,\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .icon_problem {\n  margin: 0 !important;\n  flex-shrink: 0;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .img-border {\n  border: 2px solid var(--mcdev-primary) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] ::-webkit-scrollbar-thumb {\n  border-radius: 999px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .navbar .right-menu .img-border,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .navbar .right-menu .img-border {\n  border-radius: 50% !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .logout {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 10px;\n  border: 1px solid transparent;\n  border-radius: var(--mcdev-radius-md);\n  color: var(--mcdev-header-text-muted) !important;\n  font-size: 13.5px !important;\n  cursor: pointer;\n  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .navbar .right-menu .logout:hover {\n  background-color: rgba(202, 54, 54, 0.12);\n  border-color: rgba(202, 54, 54, 0.35);\n  color: var(--mcdev-danger-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .right-menu .logout:hover {\n  background-color: #d0d1d4;\n  border-color: #1e1e1f;\n  color: #ad1d1d !important;\n}\n\n/* --------------------------------------------------------------------------\n   单色白色像素图标适配与全站悬停/选中去绿校色（避免残留原站绿或过曝发青）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .icon_logout,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .icon_tab_menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .icon_tab_more,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .icon-filter,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .Edit .edit-con .compare .add .icon-add,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-dialog__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer__close-btn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-message-box__headerbtn {\n  filter: brightness(0) saturate(100%) opacity(0.84) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .menu-button:hover .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .menu-button:hover .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-dialog__headerbtn:hover {\n  filter: brightness(0) saturate(100%) opacity(1) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .navbar .logout:hover .icon_logout {\n  filter: brightness(0) saturate(100%) invert(18%) sepia(84%) saturate(3200%) hue-rotate(352deg) brightness(88%) contrast(98%) !important;\n}\n\n/* OreUI 多项开关内图标：未选中浅石底配纯黑图标，选中绿底配纯白图标 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item:not(.active) .icon-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile:not(.active) .icon-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item:not(.active) i[class*=\"icon\"] {\n  filter: brightness(0) saturate(100%) opacity(0.88) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active .icon-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile.active .icon-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active i[class*=\"icon\"] {\n  filter: brightness(0) invert(1) opacity(0.98) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_logout,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_tab_menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_tab_more,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-filter,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_bilibili,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_qq,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_download,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .user-dropdown .dropdown-item::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_news,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-back2,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-news,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_protocol,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_pc_info,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_notice,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_datas,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .download,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-release,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-rank,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_pc,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_pe,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_international,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .tabs .tab-item:not(.active) .icon-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-add,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_delete,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_copy2,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_website,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .icon_public,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .last-year,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .last-month,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .next-month,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .next-year {\n  filter: brightness(0) saturate(100%) opacity(0.78) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .menu-button:hover .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .menu-button:hover .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .website:hover .icon_website,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .protocol:hover .icon_protocol,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .public:hover .icon_public {\n  filter: brightness(0) saturate(100%) opacity(0.95) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .logout:hover .icon_logout {\n  filter: brightness(0) saturate(100%) invert(24%) sepia(72%) saturate(2600%) hue-rotate(348deg) brightness(90%) contrast(96%) !important;\n}\n\n/* 简约浅白：平台选中图标使用清晰深中性色，完美百搭任意自定义主题色 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .icon_pe_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .icon_pc_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .icon_international_selected {\n  filter: brightness(0) saturate(100%) opacity(0.86) !important;\n}\n\n/* 极客暗黑：悬停与选中图标统一纯净浅白，完美百搭任意自定义主题色（零旧绿残留） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .navbar .menu-button:hover .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .navbar .menu-button:hover .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .website:hover .icon_website,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .protocol:hover .icon_protocol,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .public:hover .icon_public,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon_pe_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon_pc_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon_international_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-item.active .icon-box {\n  filter: brightness(0) invert(1) opacity(0.95) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .navbar .logout:hover .icon_logout {\n  filter: brightness(0) saturate(100%) invert(58%) sepia(48%) saturate(1550%) hue-rotate(322deg) brightness(102%) contrast(96%) !important;\n}\n\n/* 全站感叹号提示图标 (.icon_tip)：改用高清晰矢量圆标遮罩 + 主题主色，彻底消除原站绿方块并随自定义色实时联动 */\nhtml[data-mcdev-enabled=\"true\"] .icon_tip {\n  background-image: none !important;\n  background-color: var(--mcdev-primary) !important;\n  filter: none !important;\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23000' fill-rule='evenodd' d='M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2.75a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1Zm0 7.1a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z' clip-rule='evenodd'/%3E%3C/svg%3E\") !important;\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23000' fill-rule='evenodd' d='M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2.75a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1Zm0 7.1a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z' clip-rule='evenodd'/%3E%3C/svg%3E\") !important;\n  -webkit-mask-repeat: no-repeat !important;\n  mask-repeat: no-repeat !important;\n  -webkit-mask-position: center !important;\n  mask-position: center !important;\n  -webkit-mask-size: 14px 14px !important;\n  mask-size: 14px 14px !important;\n  opacity: 0.9 !important;\n  transition: opacity 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .icon_tip:hover {\n  opacity: 1 !important;\n}\n\n/* 暗黑：手机顶栏汉堡/省略与筛选图标统一柔和浅白，去原站橙黄 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon_tab_menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon_tab_more,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .icon-filter {\n  filter: brightness(0) invert(1) opacity(0.85) !important;\n}\n\n/* 木纹：手机顶栏汉堡/省略与筛选图标统一深暖棕，去原站橙黄 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon_tab_menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon_tab_more,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon-filter {\n  filter: brightness(0) saturate(100%) invert(20%) sepia(32%) saturate(760%) hue-rotate(348deg) brightness(90%) contrast(92%) !important;\n}\n\n/* 木纹：选中态焦糖底统一纯白图标，悬停与辅助图标统一暖棕，零原站绿残留 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon_pe_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon_pc_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .icon_international_selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-item.active .icon-box {\n  filter: brightness(0) invert(1) opacity(0.96) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .navbar .menu-button:hover .icon_problem,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .navbar .menu-button:hover .icon_mail,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .website:hover .icon_website,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .protocol:hover .icon_protocol,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .public:hover .icon_public {\n  filter: brightness(0) saturate(100%) invert(26%) sepia(46%) saturate(920%) hue-rotate(350deg) brightness(86%) contrast(94%) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .quota-item,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .quota-tip,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .disable-class {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .app-main [style*=\"color: rgb(255, 255, 255)\"]:not(.MC_Button_Primary):not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-tag--danger),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .app-main [style*=\"color:#fff\"]:not(.MC_Button_Primary):not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-tag--danger),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .app-main [style*=\"color: #fff\"]:not(.MC_Button_Primary):not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-tag--danger) {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-icon-search,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .el-icon-arrow-left,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .el-icon-arrow-right {\n  content: normal !important;\n  background-image: none !important;\n}\n\n/* --------------------------------------------------------------------------\n   页脚\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .footer {\n  margin-top: 24px !important;\n  padding: 18px 16px 24px !important;\n  border-top: 1px solid var(--mcdev-border-hairline);\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .footer .icp,\nhtml[data-mcdev-enabled=\"true\"] .footer .underage {\n  color: var(--mcdev-text-secondary) !important;\n  font-size: 13px !important;\n  line-height: 1.8 !important;\n  transition: color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .footer .icp:hover,\nhtml[data-mcdev-enabled=\"true\"] .footer .underage:hover {\n  color: var(--mcdev-link) !important;\n  text-decoration: underline !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .footer .wraning {\n  color: var(--mcdev-danger-text) !important;\n  font-size: 12px !important;\n  opacity: 0.9;\n  margin-top: 4px;\n}\n\n/* --------------------------------------------------------------------------\n   手机端响应式框架专项适配（顶栏零幽灵间隙、标题防截断、紧凑窄屏与细滚动条）\n   -------------------------------------------------------------------------- */\n@media (max-width: 768px) {\n  html[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar,\n  html[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar {\n    width: 3px !important;\n    height: 3px !important;\n    background-color: transparent !important;\n  }\n\n  html[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar-track,\n  html[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar-track {\n    background-color: transparent !important;\n    border: none !important;\n  }\n\n  html[data-mcdev-enabled=\"true\"] ::-webkit-scrollbar-thumb,\n  html[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] ::-webkit-scrollbar-thumb {\n    background-color: rgba(156, 163, 175, 0.36) !important;\n    border: none !important;\n    border-radius: 999px !important;\n    box-shadow: none !important;\n  }\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .main-container .app-main-container,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .app-main {\n  padding: 12px 12px 24px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar {\n  padding: 0 10px !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .hamburger-container {\n  width: 34px !important;\n  min-width: 34px !important;\n  padding: 0 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .navbar-title {\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  font-size: 13.5px !important;\n  line-height: 58px !important;\n  padding-left: 0 !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\n/* 手机端清除 .right-menu 内隐藏弹窗/抽屉包装器造成的幽灵间隙 */\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .right-menu {\n  gap: 0 !important;\n  flex-shrink: 0 !important;\n  margin-left: auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .right-menu .el-row {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .right-menu .mail,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .navbar .right-menu .more {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-width: 28px !important;\n  height: 32px !important;\n  margin: 0 !important;\n}\n\n\n/* === src/styles/components.css === */\n/* ==========================================================================\n   组件库重绘：饱满大气按钮尺寸与字号适配、全站精准一致间距、全按钮文字色匹配、\n   四套独立标签风格、表单与下拉、对称排序双三角、大热区纯 CSS 翻页箭头\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. 按钮系统（不压小按钮尺寸，字号自然适配按钮高度，全站间距严格一致）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .gbtn,\nhtml[data-mcdev-enabled=\"true\"] .gbtn2,\nhtml[data-mcdev-enabled=\"true\"] .short_gbtn,\nhtml[data-mcdev-enabled=\"true\"] .short_gbtn2,\nhtml[data-mcdev-enabled=\"true\"] .gbtn_grey,\nhtml[data-mcdev-enabled=\"true\"] .grey_btn,\nhtml[data-mcdev-enabled=\"true\"] .official-btn {\n  background-image: none !important;\n  height: auto !important;\n}\n\n/* 脱去外层 .MC_Theme_Vanilla 壳样式（严守 Vue v-show=\"false\" 的 display: none，用 :where 零特异性避免干扰后续状态规则） */\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:has(> .MC_Button_Primary):where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:has(> button):where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  vertical-align: middle !important;\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 !important;\n  min-height: 0 !important;\n  height: auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content .MC_Theme_Vanilla,\nhtml[data-mcdev-enabled=\"true\"] .tool-buttons .MC_Theme_Vanilla,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__footer .MC_Theme_Vanilla,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .MC_Theme_Vanilla {\n  margin: 0 !important;\n}\n\n/* 精准统一全站按钮组间距（消除 ElementUI 伪元素与 inline-block 幽灵空格，杜绝 3px/20px/40px 参差） */\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline:has(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline:has(.el-button) {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item:has(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item:has(.el-button) {\n  margin-right: 12px !important;\n  margin-left: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.MC_Theme_Vanilla)::before,\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.MC_Theme_Vanilla)::after,\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.el-button)::before,\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.el-button)::after {\n  display: none !important;\n  content: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item__content:has(.el-button),\nhtml[data-mcdev-enabled=\"true\"] .tool-buttons,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__footer {\n  display: inline-flex !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__footer {\n  display: flex !important;\n  justify-content: flex-end !important;\n}\n\n/* 表格操作列：无论跟 MC_Theme_Vanilla 还是 span(popover 更多按钮)，全行严格等距 8px */\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > div:has(.btn-operate-style),\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > div:has(.btn-operate),\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell:has(> .MC_Theme_Vanilla) {\n  display: inline-flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 8px !important;\n}\n\n/* 通用相邻按钮兜底（使用 :where 保持低权重，避免覆盖表格操作列等 flex+gap 容器） */\nhtml[data-mcdev-enabled=\"true\"] :where(:not(.tool-buttons):not(.el-form-item__content):not(.el-dialog__footer):not(.el-message-box__btns)) > .MC_Theme_Vanilla + .MC_Theme_Vanilla {\n  margin-left: 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > div:has(.btn-operate-style) > *,\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > div:has(.btn-operate) > *,\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > div > .MC_Theme_Vanilla + .MC_Theme_Vanilla,\nhtml[data-mcdev-enabled=\"true\"] .el-table__body td .cell > .MC_Theme_Vanilla + .MC_Theme_Vanilla {\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tool-buttons .MC_Theme_Vanilla,\nhtml[data-mcdev-enabled=\"true\"] .tool-buttons .el-button,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__footer .el-button,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button {\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n}\n\n/* 彻底清除原站 MC_Button_Primary 伪元素残留横线与异常反色 */\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary::after {\n  display: none !important;\n  content: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button:not([aria-disabled=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button:not([aria-disabled=\"true\"]):focus,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:focus {\n  filter: none !important;\n}\n\n/* 常规大气按钮基准（保留充裕高度 40-44px，字号 14.5px 自然适配按钮尺寸，用 :where 零特异性严守 v-show 隐藏状态） */\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .el-button:not(.el-button--text):where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  box-sizing: border-box !important;\n  height: auto !important;\n  min-height: 40px !important;\n  padding: 9px 18px calc(9px + var(--mcdev-btn-bottom-pad)) !important;\n  font-family: var(--mcdev-font-sans) !important;\n  font-size: 14.5px !important;\n  line-height: 1.2 !important;\n  font-weight: 600 !important;\n  white-space: nowrap !important;\n  vertical-align: middle !important;\n  text-shadow: none !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.1s ease, color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary > span,\nhtml[data-mcdev-enabled=\"true\"] .el-button:not(.el-button--text) > span {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  font-size: inherit !important;\n  line-height: 1.2 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary i,\nhtml[data-mcdev-enabled=\"true\"] .el-button i {\n  font-size: 14.5px !important;\n  line-height: 1 !important;\n  vertical-align: middle !important;\n}\n\n/* 表格操作列等小号按钮：舒展舒适 34px 高 + 13.5px 字号，绝不过小过扁 */\nhtml[data-mcdev-enabled=\"true\"] .MC_Size_small > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .btn-operate-style > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .btn-operate > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .el-button--small,\nhtml[data-mcdev-enabled=\"true\"] .el-button--mini {\n  min-height: 34px !important;\n  height: auto !important;\n  padding: 6px 14px calc(6px + var(--mcdev-btn-bottom-pad)) !important;\n  font-size: 13.5px !important;\n}\n\n/* 主操作按钮（严格排除 .MC_Style_Grey_2 与弹窗次级取消按钮 .el-button--default:not(.el-button--primary)） */\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Green_5,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2),\nhtml[data-mcdev-enabled=\"true\"] .el-button--primary,\nhtml[data-mcdev-enabled=\"true\"] .el-button--success,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .kp-primary-cta,\nhtml[data-mcdev-enabled=\"true\"] .gbtn:not(.gbtn_grey):not(.MC_Theme_Vanilla):not(.el-button--default),\nhtml[data-mcdev-enabled=\"true\"] .gbtn2:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .short_gbtn:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .short_gbtn2:not(.MC_Theme_Vanilla) {\n  background: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n  letter-spacing: 0.02em;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .MC_Button_Primary.MC_Style_Green_5,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button--primary,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button--success,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__btns .kp-primary-cta,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .gbtn:not(.gbtn_grey):not(.MC_Theme_Vanilla):not(.el-button--default),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .gbtn2:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .MC_Button_Primary.MC_Style_Green_5:not(:disabled):not([aria-disabled=\"true\"]),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .MC_Theme_Vanilla:not(.is-disabled):not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2):not(:disabled):not([aria-disabled=\"true\"]),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button--primary:not(.is-disabled):not(:disabled),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button--success:not(.is-disabled):not(:disabled),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__btns .kp-primary-cta:not(.is-disabled):not(:disabled),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .gbtn:not(.gbtn_grey):not(.MC_Theme_Vanilla):not(.el-button--default):not(.is-disabled),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .gbtn2:not(.MC_Theme_Vanilla):not(.is-disabled) {\n  border-color: transparent !important;\n}\n\n/* 主按钮全部后代文字强制高对比度白色 */\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Green_5 *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2) *,\nhtml[data-mcdev-enabled=\"true\"] .el-button--primary *,\nhtml[data-mcdev-enabled=\"true\"] .el-button--success *,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .kp-primary-cta *,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button--primary * {\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Green_5:hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-button--primary:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-button--success:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .kp-primary-cta:hover,\nhtml[data-mcdev-enabled=\"true\"] .gbtn:not(.gbtn_grey):not(.MC_Theme_Vanilla):not(.el-button--default):hover,\nhtml[data-mcdev-enabled=\"true\"] .gbtn2:not(.MC_Theme_Vanilla):hover {\n  background: var(--mcdev-primary-hover) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  box-shadow: var(--mcdev-btn-primary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Green_5:active,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2):active,\nhtml[data-mcdev-enabled=\"true\"] .el-button--primary:active,\nhtml[data-mcdev-enabled=\"true\"] .el-button--success:active,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .kp-primary-cta:active {\n  background: var(--mcdev-primary-active) !important;\n  box-shadow: var(--mcdev-btn-primary-active-shadow) !important;\n  padding-bottom: 9px !important;\n  padding-top: calc(9px + var(--mcdev-btn-press-pad)) !important;\n}\n\n/* 次级按钮（排除同时带有 --primary/--success/--danger 的确认主按钮） */\nhtml[data-mcdev-enabled=\"true\"] .el-button:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):not(.el-button--text),\nhtml[data-mcdev-enabled=\"true\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning),\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Grey_2,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla .MC_Style_Grey_2,\nhtml[data-mcdev-enabled=\"true\"] .button-searchform:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .begin-search,\nhtml[data-mcdev-enabled=\"true\"] .gbtn_grey:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .grey_btn:not(.MC_Theme_Vanilla),\nhtml[data-mcdev-enabled=\"true\"] .send-btn {\n  background: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n}\n\n/* 次级按钮全部后代文字强制高对比度匹配 */\nhtml[data-mcdev-enabled=\"true\"] .el-button:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):not(.el-button--text) *,\nhtml[data-mcdev-enabled=\"true\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger) *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Grey_2 *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla .MC_Style_Grey_2 *,\nhtml[data-mcdev-enabled=\"true\"] .gbtn_grey *,\nhtml[data-mcdev-enabled=\"true\"] .grey_btn *,\nhtml[data-mcdev-enabled=\"true\"] .send-btn *,\nhtml[data-mcdev-enabled=\"true\"] .autoTableStyle .el-button--default:not(.el-button--primary) {\n  color: var(--mcdev-text-on-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-button:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):not(.el-button--text):hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Grey_2:hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla .MC_Style_Grey_2:hover,\nhtml[data-mcdev-enabled=\"true\"] .button-searchform:not(.MC_Theme_Vanilla):hover,\nhtml[data-mcdev-enabled=\"true\"] .begin-search:hover,\nhtml[data-mcdev-enabled=\"true\"] .gbtn_grey:not(.MC_Theme_Vanilla):hover,\nhtml[data-mcdev-enabled=\"true\"] .grey_btn:not(.MC_Theme_Vanilla):hover,\nhtml[data-mcdev-enabled=\"true\"] .send-btn:hover {\n  background: var(--mcdev-secondary-hover) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border-color: var(--mcdev-secondary-border) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):not(.el-button--text):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .MC_Button_Primary.MC_Style_Grey_2:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .MC_Theme_Vanilla .MC_Style_Grey_2:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .send-btn:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.is-disabled):not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):not(.el-button--warning):not(.el-button--text):not(.is-disabled):not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .MC_Button_Primary.MC_Style_Grey_2:not(:disabled):not([aria-disabled=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .MC_Theme_Vanilla:not(.is-disabled) .MC_Style_Grey_2:not(:disabled):not([aria-disabled=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .send-btn:not(.is-disabled):not(:disabled):hover {\n  border-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .MC_Button_Primary.MC_Style_Grey_2:hover *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):hover *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .MC_Button_Primary.MC_Style_Grey_2:hover *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):hover * {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--default:not(.el-button--primary):not(.el-button--success):not(.el-button--danger):active,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary.MC_Style_Grey_2:active,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla .MC_Style_Grey_2:active,\nhtml[data-mcdev-enabled=\"true\"] .send-btn:active {\n  background: var(--mcdev-secondary-active) !important;\n  box-shadow: var(--mcdev-btn-secondary-active-shadow) !important;\n  padding-bottom: 9px !important;\n  padding-top: calc(9px + var(--mcdev-btn-press-pad)) !important;\n}\n\n/* 弹窗确认/取消按钮明确区分：取消采用次级浅灰/炭灰/燕麦按钮，确认采用主题主色按钮（OreUI 灰/绿，其余主题同逻辑） */\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns {\n  padding: 10px 20px 20px !important;\n  gap: 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box--center .el-message-box__btns {\n  justify-content: center !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button {\n  min-width: 104px !important;\n  min-height: 38px !important;\n  padding: 8px 20px calc(8px + var(--mcdev-btn-bottom-pad)) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button:not(.el-button--primary):not(.el-button--danger) {\n  background: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button:not(.el-button--primary):not(.el-button--danger) * {\n  color: var(--mcdev-text-on-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button:not(.el-button--primary):not(.el-button--danger):hover {\n  background: var(--mcdev-secondary-hover) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button--primary {\n  background: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__btns .el-button--primary,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__btns .el-button--primary {\n  border-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button--primary * {\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__btns .el-button--primary:hover {\n  background: var(--mcdev-primary-hover) !important;\n  box-shadow: var(--mcdev-btn-primary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Size_small > .MC_Button_Primary:active,\nhtml[data-mcdev-enabled=\"true\"] .btn-operate-style > .MC_Button_Primary:active,\nhtml[data-mcdev-enabled=\"true\"] .btn-operate > .MC_Button_Primary:active {\n  padding-bottom: 6px !important;\n  padding-top: calc(6px + var(--mcdev-btn-press-pad)) !important;\n}\n\n/* 危险按钮 */\nhtml[data-mcdev-enabled=\"true\"] .el-button--danger {\n  background: var(--mcdev-danger) !important;\n  color: #ffffff !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-danger-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--danger * {\n  color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-button--danger,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-button--danger {\n  border-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--danger:hover {\n  background: var(--mcdev-danger-hover) !important;\n  box-shadow: var(--mcdev-btn-danger-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--danger:active {\n  background: var(--mcdev-danger-active) !important;\n  box-shadow: var(--mcdev-btn-danger-active-shadow) !important;\n}\n\n/* 广场 / 榜单问号图标说明按钮 */\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_open {\n  background-color: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .MC_FeaturesTable_modal_open::after {\n  filter: brightness(0) saturate(100%) opacity(0.85) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_open:hover {\n  background-color: var(--mcdev-secondary-hover) !important;\n  border-color: var(--mcdev-primary) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_open:active {\n  background-color: var(--mcdev-secondary-active) !important;\n  box-shadow: var(--mcdev-btn-secondary-active-shadow) !important;\n}\n\n/* 纯文本按钮 */\nhtml[data-mcdev-enabled=\"true\"] .el-button--text {\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 6px 8px !important;\n  color: var(--mcdev-link) !important;\n  font-weight: 600 !important;\n  font-size: 13.5px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button--text:hover {\n  color: var(--mcdev-link-hover) !important;\n  background: var(--mcdev-primary-soft) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .el-button:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_open:focus-visible {\n  outline: 2px solid var(--mcdev-focus-ring) !important;\n  outline-offset: 2px !important;\n}\n\n/* 禁用按钮：高对比度清晰可读，并彻底清除原站残留亮灰 outline */\nhtml[data-mcdev-enabled=\"true\"] .el-button.is-disabled,\nhtml[data-mcdev-enabled=\"true\"] .el-button.is-disabled:hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla.is-disabled > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla.is-disabled > .MC_Button_Primary:hover,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:disabled,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary[aria-disabled=\"true\"],\nhtml[data-mcdev-enabled=\"true\"] .MC_Button[aria-disabled=\"true\"] {\n  opacity: 1 !important;\n  background: var(--mcdev-disabled-bg) !important;\n  background-image: none !important;\n  color: var(--mcdev-disabled-text) !important;\n  border-color: var(--mcdev-disabled-border) !important;\n  outline: none !important;\n  box-shadow: var(--mcdev-disabled-shadow) !important;\n  cursor: not-allowed !important;\n  pointer-events: none;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-button.is-disabled *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Theme_Vanilla.is-disabled > .MC_Button_Primary *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary:disabled *,\nhtml[data-mcdev-enabled=\"true\"] .MC_Button_Primary[aria-disabled=\"true\"] * {\n  color: var(--mcdev-disabled-text) !important;\n}\n\n/* --------------------------------------------------------------------------\n   2. 选项卡与分页标签（四套完全独立的造型语言）\n   - OreUI : core/TabBar 立体像素块 + 沉入深岩白底线\n   - 简白  : 现代全胶囊分段风格\n   - 暗黑  : VS Code Editor Tabs 平铺页签 + 顶部 2px 蓝线\n   - 木纹  : 柔和圆润扁平纯色家居标签\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .tabs {\n  background-color: transparent !important;\n  gap: 8px;\n  align-items: center;\n  padding-bottom: 6px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box {\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  background: var(--mcdev-tab-bg) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-neutral-shadow) !important;\n  padding: 0 18px !important;\n  height: 38px !important;\n  line-height: 1 !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  outline: none !important;\n  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\n/* 彻底清除账号管理页等选项卡点击后的旧版亮蓝 focus 框与内层白框残留 */\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:focus,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:active,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab *:focus,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab .level_tab_btn,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:focus,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:focus,\nhtml[data-mcdev-enabled=\"true\"] .tab-router li:focus {\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:focus-visible {\n  outline: 2px solid var(--mcdev-focus-ring) !important;\n  outline-offset: 2px !important;\n}\n\n/* 全主题（含 OreUI）彻底清除原站 ::before 亮蓝点击框（rgb(20, 82, 204)）与卡片式 Tab 底部残留灰线 ::after */\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):focus::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):focus-visible::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button:focus::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button:focus-visible::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_TabsA .MC_Tabs_tablist_tab:not(.source-child)::after {\n  display: none !important;\n  content: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"]:not([data-mcdev-theme=\"oreui\"]) .app-main .MC_Tabs_tablist_tab:not(.source-child)::after {\n  display: none !important;\n  content: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active):hover {\n  background: var(--mcdev-tab-hover-bg) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-primary) !important;\n  box-shadow: var(--mcdev-btn-neutral-hover-shadow) !important;\n}\n\n/* [OreUI] 1:1 还原官方 core/Toggles 分段多项开关（未选中浅石浮起 + 选中按下绿色沉落 4px 与底部居中白条） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs:has(.tab-box .tab-item:not(.nav):not(.transparent)),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs:has(.tab-box .MC_linkListC_tile) {\n  gap: 0 !important;\n  align-items: flex-end !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box + .tab-box {\n  margin-left: -2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  position: relative !important;\n  height: 42px !important;\n  margin-top: 0 !important;\n  padding: 0 20px 4px !important;\n  background-color: #d0d1d4 !important;\n  color: #1e1e1f !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.65), inset -2px 0 0 rgba(255, 255, 255, 0.4) !important;\n  font-weight: 600 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile:not(.nav):not(.transparent) *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent) * {\n  color: #1e1e1f !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active):hover {\n  background-color: #b1b2b5 !important;\n  color: #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.14) !important;\n  z-index: 1;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  height: 38px !important;\n  margin-top: 4px !important;\n  padding: 0 20px !important;\n  background-color: #3c8527 !important;\n  color: #ffffff !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.2), inset -2px -2px 0 rgba(255, 255, 255, 0.1) !important;\n  font-weight: 700 !important;\n  z-index: 2;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile.active *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile.active:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent):hover {\n  background-color: #2a641c !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .MC_linkListC_tile.active::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent)::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 28px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n  pointer-events: none !important;\n}\n\n/* [简白] 全胶囊风格 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 999px !important;\n  border-color: #d6e0ec !important;\n  background-color: #e6ecf4 !important;\n  color: #4b5a6e !important;\n  padding: 0 20px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .MC_linkListC_tile:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active):hover {\n  background-color: #dbe4f0 !important;\n  color: #141c27 !important;\n  border-color: #b7c7db !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background-color: #ffffff !important;\n  color: var(--mcdev-tab-active-text) !important;\n  border-color: var(--mcdev-primary) !important;\n  box-shadow: 0 3px 10px var(--mcdev-accent-shadow, rgba(74, 144, 226, 0.16)) !important;\n  font-weight: 700 !important;\n}\n\n/* [暗黑] VS Code Editor Tabs：锐利平顶 + 顶部 2px 科技蓝 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs {\n  gap: 2px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 3px 3px 0 0 !important;\n  background-color: #2d2d2d !important;\n  border-color: #363636 !important;\n  color: #a6a6a6 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .MC_linkListC_tile:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active):hover {\n  background-color: #343435 !important;\n  color: #e4e4e4 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background-color: #252526 !important;\n  color: #ffffff !important;\n  border-color: #3c3c3c !important;\n  border-top: 2px solid var(--mcdev-nav-indicator) !important;\n  box-shadow: none !important;\n  font-weight: 600 !important;\n}\n\n/* [木纹] 柔和圆润扁平纯色家居标签（无按钮木纹、无渐变、无微拟态） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 14px !important;\n  background-color: #f2e7d6 !important;\n  background-image: none !important;\n  border: 1px solid #dcc8ac !important;\n  color: #543d2b !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .MC_linkListC_tile:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active):hover {\n  background-color: #eadbc4 !important;\n  background-image: none !important;\n  border-color: #b8956a !important;\n  color: #3d2a1b !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background-color: #945d32 !important;\n  background-image: none !important;\n  color: #fffaf2 !important;\n  border: 1px solid transparent !important;\n  box-shadow: none !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .MC_linkListC_tile.active *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #fffaf2 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .card.active::before {\n  display: none !important;\n}\n\n/* 透明文字下划线 Tab */\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .nav:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .transparent:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  background: transparent !important;\n  border: none !important;\n  border-bottom: 3px solid transparent !important;\n  box-shadow: none !important;\n  color: var(--mcdev-text-muted) !important;\n  padding: 0 14px !important;\n  height: 38px !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: color 0.14s ease, background-color 0.14s ease, border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .nav:hover,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .transparent:hover {\n  color: var(--mcdev-text-primary) !important;\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .nav.active,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .transparent.active {\n  color: var(--mcdev-link) !important;\n  border-bottom-color: var(--mcdev-nav-indicator) !important;\n  font-weight: 700 !important;\n}\n\n/* [OreUI] 二级透明页签（如作品榜单分类）同步采用官方 core/TabBar 风格 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs:has(.tab-box .nav),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs:has(.tab-box .transparent) {\n  gap: 0 !important;\n  align-items: flex-end !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .nav:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .transparent:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  position: relative !important;\n  height: 38px !important;\n  padding: 0 16px 4px !important;\n  background: #48494a !important;\n  color: #e6e8eb !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 0 -4px 0 #313233, inset 2px 2px 0 rgba(255, 255, 255, 0.14), inset -2px 0 0 rgba(255, 255, 255, 0.08) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .nav *,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .transparent * {\n  color: inherit !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .nav:not(.active):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .transparent:not(.active):hover {\n  background: #3e3f41 !important;\n  color: #ffffff !important;\n  box-shadow: inset 0 -4px 0 #2b2c2d, inset 2px 2px 0 rgba(255, 255, 255, 0.1), inset -2px 0 0 rgba(255, 255, 255, 0.05) !important;\n  z-index: 1;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .nav.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .transparent.active {\n  height: 34px !important;\n  margin-top: 4px !important;\n  padding: 0 16px !important;\n  background: #313233 !important;\n  color: #ffffff !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.08), inset -2px -2px 0 rgba(255, 255, 255, 0.05) !important;\n  z-index: 2;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .nav.active::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs .tab-box .transparent.active::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 24px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n  pointer-events: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tabs__nav-wrap::after {\n  background-color: var(--mcdev-border-subtle) !important;\n  height: 2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tabs__item {\n  color: var(--mcdev-text-muted) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  transition: color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tabs__item:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-tabs__item.is-active {\n  color: var(--mcdev-link) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tabs__active-bar {\n  background-color: var(--mcdev-nav-indicator) !important;\n  height: 3px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] :not(.sidebar-container) .MC_Tabs_tablist {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  gap: 8px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] :not(.sidebar-container) .MC_Tabs_tablist_container {\n  background-color: transparent !important;\n  gap: 8px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .workSpaceTabs .MC_TabsB .MC_Tabs_tablist {\n  border-bottom: 1.5px solid var(--mcdev-border-subtle) !important;\n  padding: 0 !important;\n  margin-bottom: 12px !important;\n  gap: 6px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  min-height: 38px !important;\n  background: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  border-bottom: 3px solid transparent !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  color: var(--mcdev-text-muted) !important;\n  padding: 8px 16px !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: color 0.14s ease, background-color 0.14s ease, border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:hover {\n  color: var(--mcdev-text-primary) !important;\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"] {\n  background: transparent !important;\n  color: var(--mcdev-link) !important;\n  border-bottom: 3px solid var(--mcdev-nav-indicator) !important;\n  box-shadow: none !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab::after {\n  display: none !important;\n}\n\n/* 账号管理 / 系统消息 / 推广位 / 秒杀卡片式 Tab */\nhtml[data-mcdev-enabled=\"true\"] .tab-router {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  border: none !important;\n  background: transparent !important;\n  padding: 0 0 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .tab-router li:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .tabs .apply:where(:not(:empty):not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"] .tabs .auction:where(:not(:empty):not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background: var(--mcdev-tab-bg) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-neutral-shadow) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  outline: none !important;\n  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\n/* 彻底清除账号管理页等选项卡点击后的旧版亮蓝 focus 框与内层白框残留 */\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:focus,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:active,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab *:focus,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab .level_tab_btn,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:focus,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:focus,\nhtml[data-mcdev-enabled=\"true\"] .tab-router li:focus {\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .MC_linkListC_tile:focus-visible,\nhtml[data-mcdev-enabled=\"true\"] .tabs .tab-box .tab-item:focus-visible {\n  outline: 2px solid var(--mcdev-focus-ring) !important;\n  outline-offset: 2px !important;\n}\n\n/* 全主题（含 OreUI）彻底清除原站 ::before 亮蓝点击框（rgb(20, 82, 204)）与卡片式 Tab 底部残留灰线 ::after */\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):focus::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):focus-visible::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button:focus::before,\nhtml[data-mcdev-enabled=\"true\"] .MC_Tabs_controls_button:focus-visible::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_TabsA .MC_Tabs_tablist_tab:not(.source-child)::after {\n  display: none !important;\n  content: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"]:not([data-mcdev-theme=\"oreui\"]) .app-main .MC_Tabs_tablist_tab:not(.source-child)::after {\n  display: none !important;\n  content: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\n/* 隐藏周末秒杀等页面中的空占位 Tab，避免冒出多余空框 */\nhtml[data-mcdev-enabled=\"true\"] .tabs .apply:empty,\nhtml[data-mcdev-enabled=\"true\"] .tabs .auction:empty {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .MC_Tabs_tablist_tab:not(.source-child),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tab-router li,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .apply,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .auction,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .MC_Tabs_tablist_tab:not(.source-child),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tab-router li,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tabs .apply,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tabs .auction,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .app-main .MC_Tabs_tablist_tab:not(.source-child),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-dialog .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-drawer .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .tab-router li,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .tabs .apply,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .tabs .auction {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"] .tab-router li:not(.on):hover,\nhtml[data-mcdev-enabled=\"true\"] .tabs .apply:not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"] .tabs .auction:not(.choose):hover {\n  background: var(--mcdev-tab-hover-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  box-shadow: var(--mcdev-btn-neutral-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tab-router li:not(.on):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .apply:not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .auction:not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tab-router li:not(.on):hover {\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child):not([aria-selected=\"true\"]) *,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose) *,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):not(.choose) * {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"] .tab-router li.on,\nhtml[data-mcdev-enabled=\"true\"] .tabs .apply.choose,\nhtml[data-mcdev-enabled=\"true\"] .tabs .auction.choose,\nhtml[data-mcdev-enabled=\"true\"] .tabs .choose {\n  background: var(--mcdev-primary) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border-color: var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .tab-router li.on {\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"] *,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab[aria-selected=\"true\"] *,\nhtml[data-mcdev-enabled=\"true\"] .el-dialog .MC_Tabs_tablist_tab.choose *,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab[aria-selected=\"true\"] *,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .MC_Tabs_tablist_tab.choose * {\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tab-router li.on,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .apply.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .auction.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .tabs .choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .MC_Tabs_tablist_tab:not(.source-child)[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer .MC_Tabs_tablist_tab.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tab-router li.on,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tabs .apply.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tabs .auction.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .tabs .choose {\n  border-color: transparent !important;\n}\n\n/* 保持 .workSpaceTabs 下划线风格最高优先级（彻底杜绝悬停/聚焦时被通用卡片 Tab 规则劫持成方块） */\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab {\n  background: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  border-bottom: 3px solid transparent !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:focus {\n  background: var(--mcdev-bg-surface-hover) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: none !important;\n  border-bottom: 3px solid transparent !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"] {\n  background: transparent !important;\n  color: var(--mcdev-link) !important;\n  border: none !important;\n  border-bottom: 3px solid var(--mcdev-nav-indicator) !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\n/* [OreUI] 第三排工作区页签 (.workSpaceTabs) 1:1 还原官方 core/TabBar（未选中深灰石浮起 4px + 选中深炭黑沉落与贴底小白条） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .workSpaceTabs .MC_TabsB .MC_Tabs_tablist {\n  border-bottom: none !important;\n  padding: 0 !important;\n  margin-bottom: 12px !important;\n  gap: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_container {\n  display: inline-flex !important;\n  align-items: flex-end !important;\n  gap: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:where(:not([style*=\"display: none\"]):not([style*=\"display:none\"])) {\n  position: relative !important;\n  height: 40px !important;\n  min-height: 40px !important;\n  margin-top: 0 !important;\n  margin-left: -2px !important;\n  padding: 0 20px 4px !important;\n  background: #48494a !important;\n  background-image: none !important;\n  color: #e6e8eb !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 0 -4px 0 #313233, inset 2px 2px 0 rgba(255, 255, 255, 0.14), inset -2px 0 0 rgba(255, 255, 255, 0.08) !important;\n  font-weight: 600 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:first-child {\n  margin-left: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):focus {\n  background: #3e3f41 !important;\n  color: #ffffff !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 0 -4px 0 #2b2c2d, inset 2px 2px 0 rgba(255, 255, 255, 0.1), inset -2px 0 0 rgba(255, 255, 255, 0.05) !important;\n  z-index: 1;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"]:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"]:focus {\n  height: 36px !important;\n  min-height: 36px !important;\n  margin-top: 4px !important;\n  padding: 0 20px !important;\n  background: #313233 !important;\n  color: #ffffff !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.08), inset -2px -2px 0 rgba(255, 255, 255, 0.05) !important;\n  font-weight: 700 !important;\n  z-index: 2;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-main .workSpaceTabs .MC_TabsB .MC_Tabs_tablist_tab[aria-selected=\"true\"]::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 28px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n  pointer-events: none !important;\n}\n\n/* [OreUI] 推广位「申请 / 竞拍」同步还原官方 core/Toggles 样式 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs:has(> .apply) {\n  gap: 0 !important;\n  align-items: flex-end !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .apply,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .auction {\n  position: relative !important;\n  border-radius: 0 !important;\n  background-color: #d0d1d4 !important;\n  color: #1e1e1f !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.65), inset -2px 0 0 rgba(255, 255, 255, 0.4) !important;\n  padding-bottom: 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .auction:not([style*=\"display: none\"]) {\n  margin-left: -2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .apply:not(.choose):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .auction:not(.choose):hover {\n  background-color: #b1b2b5 !important;\n  color: #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.14) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .apply.choose,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .auction.choose {\n  background-color: #3c8527 !important;\n  color: #ffffff !important;\n  padding-bottom: 0 !important;\n  margin-top: 4px !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.2), inset -2px -2px 0 rgba(255, 255, 255, 0.1) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .apply.choose::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .tabs > .auction.choose::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 28px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n  pointer-events: none !important;\n}\n\n/* --------------------------------------------------------------------------\n   3. 文本输入框、下拉框与表单控件\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .el-form--inline .el-form-item {\n  margin-right: 14px !important;\n  margin-bottom: 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-form-item__label,\nhtml[data-mcdev-enabled=\"true\"] label {\n  color: var(--mcdev-text-secondary) !important;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-textarea__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-date-editor.el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-range-editor.el-input__inner {\n  background-color: var(--mcdev-input-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-input-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-input-shadow) !important;\n  font-size: 13.5px !important;\n  transition: border-color 0.14s ease, background-color 0.14s ease, box-shadow 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input__inner:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-textarea__inner:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-range-editor.el-input__inner:hover {\n  background-color: var(--mcdev-input-hover-bg) !important;\n  border-color: var(--mcdev-input-hover-border) !important;\n  box-shadow: var(--mcdev-input-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input__inner:focus,\nhtml[data-mcdev-enabled=\"true\"] .el-textarea__inner:focus,\nhtml[data-mcdev-enabled=\"true\"] .el-range-editor.is-active {\n  border-color: var(--mcdev-input-focus-border) !important;\n  box-shadow: var(--mcdev-input-focus-shadow) !important;\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader .el-input__inner {\n  background-color: var(--mcdev-select-bg) !important;\n  color: var(--mcdev-select-text) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-select-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-select-shadow) !important;\n  padding-bottom: var(--mcdev-select-pad-bottom) !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input .el-input__inner::placeholder,\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input .el-input__inner::-webkit-input-placeholder,\nhtml[data-mcdev-enabled=\"true\"] .autoTableStyle .el-select .el-input .el-input__inner::-webkit-input-placeholder,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader .el-input .el-input__inner::placeholder,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader .el-input .el-input__inner::-webkit-input-placeholder {\n  color: var(--mcdev-select-placeholder) !important;\n  font-weight: 500 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select:hover .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader:hover .el-input__inner {\n  background-color: var(--mcdev-select-hover-bg) !important;\n  border-color: var(--mcdev-select-border) !important;\n  box-shadow: var(--mcdev-select-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-select:hover .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-cascader:hover .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-select:hover .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-cascader:hover .el-input__inner {\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input.is-focus .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader .el-input.is-focus .el-input__inner {\n  background-color: var(--mcdev-select-focus-bg) !important;\n  border-color: var(--mcdev-input-focus-border) !important;\n  box-shadow: var(--mcdev-select-focus-shadow) !important;\n  padding-bottom: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select .el-input.is-focus .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-cascader .el-input.is-focus .el-input__inner {\n  border-color: #1e1e1f !important;\n  outline: 2px solid #ffffff !important;\n  outline-offset: 1px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input .el-select__caret,\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-input__icon,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader .el-input__icon {\n  color: var(--mcdev-select-caret) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-editor .el-range-input {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-editor .el-range-separator,\nhtml[data-mcdev-enabled=\"true\"] .el-input__icon {\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input-group__append,\nhtml[data-mcdev-enabled=\"true\"] .el-input-group__prepend,\nhtml[data-mcdev-enabled=\"true\"] .el-input-number__decrease,\nhtml[data-mcdev-enabled=\"true\"] .el-input-number__increase {\n  background-color: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border-color: var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input-number__decrease:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-input-number__increase:hover {\n  background-color: var(--mcdev-secondary-hover) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input.is-disabled .el-input__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-textarea.is-disabled .el-textarea__inner {\n  background-color: var(--mcdev-disabled-bg) !important;\n  color: var(--mcdev-disabled-text) !important;\n  border-color: var(--mcdev-disabled-border) !important;\n  box-shadow: none !important;\n}\n\n/* 仅图片卡片与头像上传区使用虚线框，行内文字上传（如账号管理「重新上传」）保持干净无外框重影 */\nhtml[data-mcdev-enabled=\"true\"] .el-upload--text {\n  background-color: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-upload--picture-card,\nhtml[data-mcdev-enabled=\"true\"] .avatar-uploader .el-upload,\nhtml[data-mcdev-enabled=\"true\"] .el-upload-dragger {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-muted) !important;\n  border: 1.5px dashed var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  transition: border-color 0.14s ease, background-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .avatar-uploader-icon,\nhtml[data-mcdev-enabled=\"true\"] .el-upload .el-icon-plus {\n  color: var(--mcdev-text-muted) !important;\n  border-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-input .el-input__count,\nhtml[data-mcdev-enabled=\"true\"] .el-input .el-input__count .el-input__count-inner,\nhtml[data-mcdev-enabled=\"true\"] .el-textarea .el-input__count {\n  color: var(--mcdev-text-muted) !important;\n  background-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-upload--picture-card:hover,\nhtml[data-mcdev-enabled=\"true\"] .avatar-uploader .el-upload:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-upload-dragger:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  border-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-link) !important;\n}\n\n/* 复选框 & 单选框 */\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox__inner {\n  background-color: var(--mcdev-input-bg) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox:hover .el-checkbox__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-radio:hover .el-radio__inner {\n  border-color: var(--mcdev-primary) !important;\n  box-shadow: 0 0 0 2px var(--mcdev-primary-soft);\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox__input.is-checked .el-checkbox__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox__input.is-indeterminate .el-checkbox__inner {\n  background-color: var(--mcdev-primary) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-checkbox__input.is-checked .el-checkbox__inner {\n  border-color: #1e1e1f !important;\n  box-shadow: inset 0 -2px 0 #1d4d13;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox__label,\nhtml[data-mcdev-enabled=\"true\"] .el-radio__label {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-checkbox__input.is-checked + .el-checkbox__label,\nhtml[data-mcdev-enabled=\"true\"] .el-radio__input.is-checked + .el-radio__label {\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 600;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-radio__inner {\n  background-color: var(--mcdev-input-bg) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-radio__input.is-checked .el-radio__inner {\n  background-color: var(--mcdev-primary) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\n/* 开关 */\nhtml[data-mcdev-enabled=\"true\"] .el-switch__core {\n  background-color: var(--mcdev-switch-off-bg) !important;\n  border-color: var(--mcdev-border-strong) !important;\n  transition: background-color 0.16s ease, border-color 0.16s ease, filter 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-switch:hover .el-switch__core {\n  filter: brightness(1.08);\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-switch.is-checked .el-switch__core {\n  background-color: var(--mcdev-primary) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-switch__core {\n  border-radius: 0 !important;\n  border: 2px solid #1e1e1f !important;\n  background-color: #58585a !important;\n  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.35);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-switch.is-checked .el-switch__core {\n  background-color: #3c8527 !important;\n  border-color: #1e1e1f !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-switch__core::after {\n  border-radius: 0 !important;\n  background-color: #e6e8eb !important;\n  border: 1.5px solid #1e1e1f;\n  box-shadow: inset 0 -2px 0 #8c8d90, inset 1px 1px 0 #ffffff;\n}\n\n/* 下拉面板、日期选择面板、级联面板、气泡提示 */\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader__dropdown,\nhtml[data-mcdev-enabled=\"true\"] .el-autocomplete-suggestion,\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu,\nhtml[data-mcdev-enabled=\"true\"] .el-picker-panel,\nhtml[data-mcdev-enabled=\"true\"] .el-popover {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-select-dropdown,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-cascader__dropdown,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-picker-panel,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dropdown-menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-popover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-select-dropdown,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-cascader__dropdown,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-picker-panel,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dropdown-menu,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-popover {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-popper .popper__arrow {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__list {\n  padding: 4px 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__list {\n  padding: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader-node,\nhtml[data-mcdev-enabled=\"true\"] .el-autocomplete-suggestion li {\n  color: var(--mcdev-text-primary) !important;\n  background-color: transparent !important;\n  padding: 0 14px !important;\n  height: 36px !important;\n  line-height: 36px !important;\n  font-size: 13.5px !important;\n  transition: background-color 0.12s ease, color 0.12s ease;\n}\n\n/* 下拉菜单项自适应高度，防止手机端两行「用户信息」与下方菜单项重叠截断 */\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu__item {\n  color: var(--mcdev-text-primary) !important;\n  background-color: transparent !important;\n  padding: 8px 14px !important;\n  height: auto !important;\n  min-height: 38px !important;\n  line-height: 1.45 !important;\n  font-size: 13.5px !important;\n  transition: background-color 0.12s ease, color 0.12s ease;\n}\n\n/* 彻底移除 ElementUI 原站深黑粗分割条 ::before，改用柔和主题细边线 */\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu__item--divided {\n  margin-top: 0 !important;\n  border-top: 1px solid var(--mcdev-border-hairline) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu__item--divided::before {\n  display: none !important;\n  content: none !important;\n  height: 0 !important;\n  margin: 0 !important;\n}\n\n/* 手机端右上角 ... 用户更多菜单专项精修 */\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown {\n  padding: 6px 0 !important;\n  min-width: 230px !important;\n  max-width: calc(100vw - 24px) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .el-dropdown-menu__item {\n  padding: 10px 14px !important;\n  border-bottom: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .dropdown-item,\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .logout {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  position: relative !important;\n  width: 100% !important;\n  padding: 0 18px 0 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  border: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .dropdown-item::after {\n  position: absolute !important;\n  right: 0 !important;\n  top: 50% !important;\n  transform: translateY(-50%) !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .img-border {\n  width: 38px !important;\n  height: 38px !important;\n  flex-shrink: 0 !important;\n  margin: 0 !important;\n  border: 2px solid var(--mcdev-primary) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .el-dropdown-menu.user-dropdown .img-border,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .el-dropdown-menu.user-dropdown .img-border {\n  border-radius: 50% !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .title-text,\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .title-text p {\n  margin: 0 !important;\n  padding: 0 !important;\n  line-height: 1.4 !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown div.title-text > p:first-child {\n  font-size: 14px !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown div.title-text > p:last-child {\n  font-size: 12px !important;\n  color: var(--mcdev-text-muted) !important;\n  margin-top: 2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu.user-dropdown .icon {\n  margin: 0 !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item {\n  border-top: none !important;\n  border-left: none !important;\n  border-right: none !important;\n  border-bottom: 1px solid var(--mcdev-border-hairline) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item:last-child,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item:last-child {\n  border-bottom: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__item,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-dropdown-menu__item {\n  border-bottom: 1px solid #313233 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__item:last-child,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-dropdown-menu__item:last-child {\n  border-bottom: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item.hover,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader-node:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu__item:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-dropdown-menu__item--divided:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-autocomplete-suggestion li:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-top: none !important;\n  border-left: none !important;\n  border-right: none !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__item.hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__item:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-dropdown-menu__item:hover {\n  background-color: #58585a !important;\n  color: #ffffff !important;\n  box-shadow: inset 2px 0 0 rgba(255, 255, 255, 0.25), inset -2px 0 0 rgba(255, 255, 255, 0.25) !important;\n}\n\n/* 全面接管单选与多选（.is-multiple）下拉选中态，彻底清除原站亮绿底色 rgb(134, 213, 98)、1px 白框、focus 描边与级联荧光绿复选框 */\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown__item.selected,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected.hover,\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader-node.is-active {\n  background-color: var(--mcdev-primary-soft) !important;\n  color: var(--mcdev-link) !important;\n  border-top: none !important;\n  border-left: none !important;\n  border-right: none !important;\n  box-shadow: none !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected::after {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown__item.selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected.hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-cascader-node.is-active {\n  background-color: #3c8527 !important;\n  color: #ffffff !important;\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.2), inset 0 -2px 0 #1d4d13 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-select-dropdown.is-multiple .el-select-dropdown__item.selected::after {\n  color: #ffffff !important;\n}\n\n/* 级联选择器多选框彻底消除原站荧光纯绿 rgb(85, 255, 0) */\nhtml[data-mcdev-enabled=\"true\"] .el-cascader__dropdown .el-cascader-panel .el-cascader-menu .el-cascader-menu__wrap .is-active .is-checked .el-checkbox__inner,\nhtml[data-mcdev-enabled=\"true\"] .el-cascader-panel .el-checkbox__input.is-checked .el-checkbox__inner {\n  background-color: var(--mcdev-primary) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\n/* 多选输入框内小标签关闭按钮适配主题文字色 */\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-tag__close.el-icon-close {\n  background-color: transparent !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-select .el-tag__close.el-icon-close:hover {\n  background-color: var(--mcdev-primary-soft) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.available:hover span {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.in-range div,\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.in-range div:hover {\n  background-color: var(--mcdev-primary-soft) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.start-date span,\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.end-date span,\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.current:not(.disabled) span {\n  background-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-picker__header-label,\nhtml[data-mcdev-enabled=\"true\"] .el-picker-panel__icon-btn,\nhtml[data-mcdev-enabled=\"true\"] .el-date-table th,\nhtml[data-mcdev-enabled=\"true\"] .el-date-table td.available {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-date-picker__header-label:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-picker-panel__icon-btn:hover {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tooltip__popper.is-light,\nhtml[data-mcdev-enabled=\"true\"] .el-tooltip__popper.is-dark {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n}\n\n/* --------------------------------------------------------------------------\n   4. 表格与对称现代排序控件\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .el-table {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  overflow: hidden;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-table,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-table,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-table {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table::before,\nhtml[data-mcdev-enabled=\"true\"] .el-table::after,\nhtml[data-mcdev-enabled=\"true\"] .el-table__fixed::before,\nhtml[data-mcdev-enabled=\"true\"] .el-table__fixed-right::before {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th,\nhtml[data-mcdev-enabled=\"true\"] .el-table th.is-leaf,\nhtml[data-mcdev-enabled=\"true\"] .el-table th.el-table__cell,\n/* 表头单元格统一背景与底边线，内层 div 保持透明零边框以彻底消除排序列悬停“套娃框” */\nhtml[data-mcdev-enabled=\"true\"] .el-table__header-wrapper th {\n  background-color: var(--mcdev-table-header-bg) !important;\n  background-image: var(--mcdev-table-header-image, none) !important;\n  color: var(--mcdev-text-secondary) !important;\n  border-color: var(--mcdev-table-border) !important;\n  border-top: none !important;\n  border-left: none !important;\n  border-right: none !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-table-border) !important;\n  font-weight: 700 !important;\n  font-size: 13.5px !important;\n  padding: 11px 2px !important;\n  vertical-align: middle !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table__header-wrapper thead div {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  color: inherit !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th.is-sortable {\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th.is-sortable:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th .cell {\n  display: inline-flex !important;\n  align-items: center !important;\n  line-height: 1.4 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .caret-wrapper {\n  display: inline-flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 3px !important;\n  width: 16px !important;\n  height: 18px !important;\n  margin-left: 5px !important;\n  vertical-align: middle !important;\n  position: relative !important;\n  cursor: pointer !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .sort-caret {\n  position: static !important;\n  top: auto !important;\n  bottom: auto !important;\n  left: auto !important;\n  width: 0 !important;\n  height: 0 !important;\n  border-left: 4px solid transparent !important;\n  border-right: 4px solid transparent !important;\n  transition: border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .sort-caret.ascending {\n  border-top: none !important;\n  border-bottom: 5px solid var(--mcdev-sort-caret) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .sort-caret.descending {\n  border-bottom: none !important;\n  border-top: 5px solid var(--mcdev-sort-caret) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th.is-sortable:hover .sort-caret.ascending {\n  border-bottom-color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table th.is-sortable:hover .sort-caret.descending {\n  border-top-color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .ascending .sort-caret.ascending {\n  border-bottom-color: var(--mcdev-primary-tint) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .descending .sort-caret.descending {\n  border-top-color: var(--mcdev-primary-tint) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table tr,\nhtml[data-mcdev-enabled=\"true\"] .el-table .el-table__body .el-table__row {\n  background-color: var(--mcdev-table-row-bg) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .el-table__body .el-table__row:nth-child(even) {\n  background-color: var(--mcdev-table-row-alt-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table td,\nhtml[data-mcdev-enabled=\"true\"] .el-table td.el-table__cell {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n  border-color: var(--mcdev-table-border) !important;\n  border-top: none !important;\n  border-left: none !important;\n  border-right: none !important;\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n  padding: 10px 2px !important;\n  font-size: 13.5px !important;\n  transition: background-color 0.12s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table .cell {\n  padding-left: 10px !important;\n  padding-right: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table--enable-row-hover .el-table__body tr:hover > td,\nhtml[data-mcdev-enabled=\"true\"] .el-table__body tr:hover > td,\nhtml[data-mcdev-enabled=\"true\"] .el-table__body tr.hover-row > td {\n  background-color: var(--mcdev-table-row-hover-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table__empty-block {\n  background-color: var(--mcdev-table-row-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-table__empty-text,\nhtml[data-mcdev-enabled=\"true\"] .empty .empty__description {\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-loading-mask {\n  background-color: var(--mcdev-loading-bg) !important;\n}\n\n/* --------------------------------------------------------------------------\n   5. 分页器（大点击热区、解除 clip-path 裁剪与旋转、纯 CSS 几何箭头）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .el-pagination {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-wrap: wrap !important;\n  gap: 6px !important;\n  color: var(--mcdev-text-secondary) !important;\n  margin-top: 18px !important;\n  padding: 4px 0 !important;\n  font-size: 13.5px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination span:not([class*=\"suffix\"]),\nhtml[data-mcdev-enabled=\"true\"] .el-pagination__total,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination__jump {\n  display: inline-flex !important;\n  align-items: center !important;\n  height: 34px !important;\n  line-height: 34px !important;\n  color: var(--mcdev-text-secondary) !important;\n  font-size: 13.5px !important;\n  margin: 0 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .el-pager {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-prev,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-next {\n  content: normal !important;\n  clip-path: none !important;\n  -webkit-clip-path: none !important;\n  transform: none !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  box-sizing: border-box !important;\n  min-width: 40px !important;\n  width: auto !important;\n  height: 34px !important;\n  padding: 0 11px var(--mcdev-btn-bottom-pad) !important;\n  margin: 0 !important;\n  background-color: var(--mcdev-secondary-bg) !important;\n  background-image: none !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-prev i,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-next i {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-prev::before,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-next::before {\n  content: \"\" !important;\n  display: block !important;\n  width: 7px !important;\n  height: 7px !important;\n  border-top: 2px solid currentColor !important;\n  border-left: 2px solid currentColor !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-prev::before {\n  transform: translateX(2px) rotate(-45deg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-next::before {\n  transform: translateX(-2px) rotate(135deg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pager li {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  box-sizing: border-box !important;\n  min-width: 34px !important;\n  height: 34px !important;\n  line-height: 1 !important;\n  padding: 0 9px var(--mcdev-btn-bottom-pad) !important;\n  margin: 0 !important;\n  background-color: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-prev:not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-pagination .btn-next:not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"] .el-pager li:not(.active):hover {\n  background-color: var(--mcdev-secondary-hover) !important;\n  border-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-link) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-pagination .btn-prev:not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-pagination .btn-next:not(:disabled):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .el-pager li:not(.active):hover {\n  border-color: #1e1e1f !important;\n  color: #1e1e1f !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination button:disabled {\n  background-color: var(--mcdev-disabled-bg) !important;\n  color: var(--mcdev-disabled-text) !important;\n  border-color: var(--mcdev-disabled-border) !important;\n  box-shadow: var(--mcdev-disabled-shadow) !important;\n  cursor: not-allowed !important;\n  opacity: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pager li.active {\n  background-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border-color: var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-pager li.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-pager li.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-pager li.active {\n  border-color: var(--mcdev-primary) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination__editor.el-input {\n  width: 54px !important;\n  margin: 0 6px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-pagination__editor.el-input .el-input__inner {\n  height: 34px !important;\n  line-height: 32px !important;\n  padding: 0 6px !important;\n  text-align: center !important;\n  font-size: 13.5px !important;\n}\n\n/* --------------------------------------------------------------------------\n   6. 弹窗、抽屉、消息提示、折叠面板、标签、进度条、Quill 编辑器\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .v-modal {\n  background-color: var(--mcdev-bg-overlay) !important;\n  opacity: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n  padding: 0 !important;\n  overflow: hidden;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__header,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__header,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__header {\n  background-color: var(--mcdev-bg-header) !important;\n  background-image: var(--mcdev-bg-header-image, none) !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-header-shadow) !important;\n  padding: 14px 20px !important;\n  margin-bottom: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__header {\n  background-color: var(--mcdev-table-header-bg) !important;\n  border-bottom-color: var(--mcdev-border-subtle) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__title,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__title,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__title,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__header,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__header span,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__header [role=\"heading\"] {\n  color: var(--mcdev-header-text) !important;\n  font-weight: 700 !important;\n  font-size: 16px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__header span,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__header [role=\"heading\"],\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__header span,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__header [role=\"heading\"] {\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* 手机端底部弹出抽屉贴合底边，仅保留顶部双圆角 */\nhtml[data-mcdev-enabled=\"true\"] .el-drawer.btt {\n  border-radius: var(--mcdev-radius-lg) var(--mcdev-radius-lg) 0 0 !important;\n  border-bottom: none !important;\n  border-left: none !important;\n  border-right: none !important;\n}\n\n/* 手机端分段标签紧凑化，避免「内容库资源」右侧溢屏裁切 */\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .tabs {\n  flex-wrap: wrap !important;\n  gap: 8px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .tabs .tab-box {\n  width: auto !important;\n  flex: 0 0 auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-wrapper.mobile .tabs {\n  gap: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  min-width: auto !important;\n  padding: 0 12px var(--mcdev-btn-bottom-pad) !important;\n  font-size: 13px !important;\n  height: 36px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-wrapper.mobile .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .app-wrapper.mobile .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  height: 32px !important;\n  margin-top: 4px !important;\n  padding: 0 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__headerbtn,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__headerbtn,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__close-btn {\n  padding: 4px 6px !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  transition: background-color 0.14s ease !important;\n}\n\n/* 简白 / 暗黑 / 木纹弹窗关闭按钮：清除原站粗糙像素叉背景图，改用清晰现代矢量 × */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__close-btn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__close-btn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-dialog__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-message-box__headerbtn,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-drawer__close-btn {\n  background-image: none !important;\n  filter: none !important;\n  width: 30px !important;\n  height: 30px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-drawer__close-btn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-drawer__close-btn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-dialog__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-message-box__headerbtn .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .el-drawer__close-btn .el-icon-close {\n  display: inline-block !important;\n  font-size: 18px !important;\n  color: var(--mcdev-text-secondary) !important;\n  visibility: visible !important;\n  opacity: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-dialog__headerbtn:hover .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .el-message-box__headerbtn:hover .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-dialog__headerbtn:hover .el-icon-close,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .el-message-box__headerbtn:hover .el-icon-close {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__headerbtn:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__headerbtn:hover,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__close-btn:hover {\n  background-color: rgba(128, 128, 128, 0.2) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-dialog__body,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__content,\nhtml[data-mcdev-enabled=\"true\"] .el-message-box__message,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer__body {\n  color: var(--mcdev-text-primary) !important;\n  background-color: var(--mcdev-bg-surface) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message,\nhtml[data-mcdev-enabled=\"true\"] .el-notification {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-message__content,\nhtml[data-mcdev-enabled=\"true\"] .el-notification__title,\nhtml[data-mcdev-enabled=\"true\"] .el-notification__content {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tag {\n  background-color: var(--mcdev-bg-surface-alt) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tag--success {\n  background-color: var(--mcdev-primary-soft) !important;\n  color: var(--mcdev-success-text) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-tag--danger {\n  background-color: var(--mcdev-danger) !important;\n  color: #ffffff !important;\n  border-color: var(--mcdev-danger) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-collapse {\n  background-color: transparent !important;\n  border: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item {\n  background-color: var(--mcdev-bg-surface) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: none !important;\n  margin-bottom: 8px;\n  overflow: hidden;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item__header,\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item__wrap,\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item__content {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item__header {\n  padding: 0 14px !important;\n  transition: background-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-collapse-item__header:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-progress .el-progress-bar__outer {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-progress .el-progress-bar__inner {\n  background: var(--mcdev-primary) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.24) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-progress .el-progress-bar__innerText {\n  color: var(--mcdev-text-on-primary) !important;\n  font-weight: 700 !important;\n}\n\n/* Quill 富文本编辑器 */\nhtml[data-mcdev-enabled=\"true\"] .ql-toolbar.ql-snow {\n  background-color: var(--mcdev-table-header-bg) !important;\n  background-image: var(--mcdev-table-header-image, none) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-input-border) !important;\n  border-bottom: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) var(--mcdev-radius-md) 0 0 !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-toolbar.ql-snow button,\nhtml[data-mcdev-enabled=\"true\"] .ql-toolbar.ql-snow .ql-formats span,\nhtml[data-mcdev-enabled=\"true\"] .edit-quill .ql-toolbar span {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-container.ql-snow {\n  background-color: var(--mcdev-input-bg) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-input-border) !important;\n  border-top: none !important;\n  border-radius: 0 0 var(--mcdev-radius-md) var(--mcdev-radius-md) !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-size.ql-picker,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-header.ql-picker,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-font.ql-picker {\n  background-color: var(--mcdev-select-bg) !important;\n  color: var(--mcdev-select-text) !important;\n  border: 1px solid var(--mcdev-select-border) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-size.ql-picker .ql-picker-label,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-size.ql-picker .ql-picker-label::before,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-label,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-label::before {\n  color: var(--mcdev-select-text) !important;\n  background-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-size.ql-picker:hover,\nhtml[data-mcdev-enabled=\"true\"] .ql-toolbar.ql-snow button:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-options {\n  background-color: var(--mcdev-bg-surface) !important;\n  border: 1px solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-item,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-item::before {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-item:hover,\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-picker-item.ql-selected {\n  color: var(--mcdev-link) !important;\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-editor.ql-blank::before {\n  color: var(--mcdev-placeholder) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-stroke {\n  stroke: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-fill {\n  fill: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .ql-snow .ql-size .ql-stroke {\n  stroke: var(--mcdev-select-caret) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .edit-quill .text-limit,\nhtml[data-mcdev-enabled=\"true\"] .text-limit {\n  background-color: transparent !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\n\n/* === src/styles/pages.css === */\n/* ==========================================================================\n   开发者平台各核心业务页面专项精修\n   覆盖：广场、作品管理、发布编辑、反馈、数据分析、收益、榜单、账号、折扣特卖、活动/推广/秒杀、消息、登录页\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. 广场主页（#/square）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .banner,\nhtml[data-mcdev-enabled=\"true\"] .news,\nhtml[data-mcdev-enabled=\"true\"] .guides,\nhtml[data-mcdev-enabled=\"true\"] .datas,\nhtml[data-mcdev-enabled=\"true\"] .publish-container,\nhtml[data-mcdev-enabled=\"true\"] .works-list {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .banner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .news,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .guides,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .datas,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .publish-container,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .works-list,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .banner,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .news,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .guides,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .datas,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .publish-container,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .works-list {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .banner {\n  overflow: hidden;\n}\n\n/* 手机端广场轮播卡片去多余上下留白，卡片高度随轮播自适应 */\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner .el-carousel {\n  padding: 0 !important;\n  height: auto !important;\n  min-height: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner .el-carousel__container {\n  height: 196px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner .el-carousel__indicators--outside {\n  margin: 0 !important;\n  padding: 6px 0 8px !important;\n  line-height: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner .el-carousel__item {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .banner .el-carousel__item img {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .news,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .guides,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .datas,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .publish-container,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .works-list {\n  padding: 14px 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .no-banner-content {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .news,\nhtml[data-mcdev-enabled=\"true\"] .guides,\nhtml[data-mcdev-enabled=\"true\"] .datas,\nhtml[data-mcdev-enabled=\"true\"] .publish-container,\nhtml[data-mcdev-enabled=\"true\"] .works-list {\n  padding: 16px 20px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .news_header,\nhtml[data-mcdev-enabled=\"true\"] .guides_header,\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-header,\nhtml[data-mcdev-enabled=\"true\"] .release-header,\nhtml[data-mcdev-enabled=\"true\"] .work_header {\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 700 !important;\n  border-bottom: 1px solid var(--mcdev-border-hairline);\n  padding-bottom: 10px;\n  margin-bottom: 10px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .news li,\nhtml[data-mcdev-enabled=\"true\"] .guides_content .guides_content_head,\nhtml[data-mcdev-enabled=\"true\"] .platform .guides_content_head {\n  border-bottom: 1px solid var(--mcdev-border-hairline) !important;\n  color: var(--mcdev-text-primary) !important;\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .news li:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .guides li,\nhtml[data-mcdev-enabled=\"true\"] .platform_tools {\n  border-radius: var(--mcdev-radius-sm);\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .guides li:hover,\nhtml[data-mcdev-enabled=\"true\"] .platform_tools:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .more-analysis {\n  color: var(--mcdev-text-muted) !important;\n  transition: color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .more-analysis:hover {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .news .news_content,\nhtml[data-mcdev-enabled=\"true\"] .guides .guides_content,\nhtml[data-mcdev-enabled=\"true\"] .guides .platform,\nhtml[data-mcdev-enabled=\"true\"] .platform > ul {\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  scrollbar-width: thin !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .news .news_content,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .guides .guides_content,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .guides .platform {\n  height: auto !important;\n  max-height: 280px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list .content {\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas {\n  height: auto !important;\n  min-height: 224px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .desc {\n  color: var(--mcdev-text-muted) !important;\n  margin-bottom: 14px !important;\n  line-height: 1.55 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .desc p {\n  margin: 0 !important;\n  line-height: 1.55 !important;\n}\n\n/* 最新数据指标卡片化网格排版：桌面端 4 列、窄屏与手机端 2×2 四宫格，彻底消除上下挤叠 */\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content,\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .have-component {\n  width: 100% !important;\n  height: auto !important;\n  overflow: visible !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .have-component .el-row {\n  display: grid !important;\n  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n  gap: 12px !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .have-component .el-row::before,\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .have-component .el-row::after {\n  display: none !important;\n  content: none !important;\n}\n\n@media (max-width: 1180px) {\n  html[data-mcdev-enabled=\"true\"] .datas .datas-content .have-component .el-row {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n    gap: 10px !important;\n  }\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .datas .datas-content .have-component .el-row {\n  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  gap: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .data-item {\n  width: auto !important;\n  float: none !important;\n  margin: 0 !important;\n  padding: 13px 10px !important;\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  border: 1px solid var(--mcdev-border-hairline) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 6px !important;\n  text-align: center !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .datas .datas-content .data-item {\n  background-color: #363738 !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.25) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .data-item > p:first-child {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 4px !important;\n  margin: 0 !important;\n  font-size: 12.5px !important;\n  line-height: 1.3 !important;\n  color: var(--mcdev-text-secondary) !important;\n  white-space: nowrap !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .data-item > p:first-child .icon {\n  margin: 0 !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-number {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 5px !important;\n  margin: 2px 0 !important;\n  font-size: 22px !important;\n  line-height: 1.2 !important;\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 700 !important;\n  word-break: break-all !important;\n}\n\n/* 原站趋势箭头真实像素为 10x14 却贴在 20x20 左上角；改用矢量遮罩 + 变量着色，全主题与自定义色实时精准联动 */\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-number .icon {\n  display: inline-block !important;\n  width: 14px !important;\n  height: 16px !important;\n  margin: 0 !important;\n  background-position: center center !important;\n  background-repeat: no-repeat !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-number .icon.diamond-down {\n  background-image: none !important;\n  background-color: var(--mcdev-primary) !important;\n  filter: none !important;\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='14' viewBox='0 0 10 14'%3E%3Cpath d='M3 0h4v8h3v2H8v2H6v2H4v-2H2v-2H0V8h3V0z' fill='%23000'/%3E%3C/svg%3E\") !important;\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='14' viewBox='0 0 10 14'%3E%3Cpath d='M3 0h4v8h3v2H8v2H6v2H4v-2H2v-2H0V8h3V0z' fill='%23000'/%3E%3C/svg%3E\") !important;\n  -webkit-mask-repeat: no-repeat !important;\n  mask-repeat: no-repeat !important;\n  -webkit-mask-position: center !important;\n  mask-position: center !important;\n  -webkit-mask-size: 10px 14px !important;\n  mask-size: 10px 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-number .icon.diamond-up {\n  background-image: none !important;\n  background-color: var(--mcdev-danger-text, #d93829) !important;\n  filter: none !important;\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='14' viewBox='0 0 10 14'%3E%3Cpath d='M4 0h2v2h2v2h2v2H7v8H3V6H0V4h2V2h2V0z' fill='%23000'/%3E%3C/svg%3E\") !important;\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='14' viewBox='0 0 10 14'%3E%3Cpath d='M4 0h2v2h2v2h2v2H7v8H3V6H0V4h2V2h2V0z' fill='%23000'/%3E%3C/svg%3E\") !important;\n  -webkit-mask-repeat: no-repeat !important;\n  mask-repeat: no-repeat !important;\n  -webkit-mask-position: center !important;\n  mask-position: center !important;\n  -webkit-mask-size: 10px 14px !important;\n  mask-size: 10px 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .datas .datas-content .data-item > p.color3 {\n  margin: 0 !important;\n  font-size: 11.5px !important;\n  line-height: 1.4 !important;\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-pixel-font=\"true\"] .datas .datas-number {\n  font-family: var(--mcdev-font-heading) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .publish-container {\n  height: auto !important;\n  min-height: 156px;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .publish-container .release-content {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .publish-container .release-btn {\n  margin: 0 auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .release-title {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-carousel__button {\n  background-color: var(--mcdev-secondary-bg) !important;\n  opacity: 0.6;\n  transition: opacity 0.14s ease, background-color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-carousel__button:hover {\n  opacity: 0.92;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-carousel__indicator.is-active .el-carousel__button {\n  background-color: var(--mcdev-primary-tint) !important;\n  opacity: 1;\n}\n\n/* 作品榜单 #opusTab：在广场紧凑卡片与手机端改为 2 列等宽规整矩阵，隐藏无意义的左右翻页箭头并消除 OreUI 错层 */\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab {\n  position: relative !important;\n  margin-bottom: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .arrowLeft,\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .arrowRight {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab > .el-row {\n  padding: 0 !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .tabs {\n  display: grid !important;\n  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  gap: 6px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: visible !important;\n  height: auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .tabs .tab-box,\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .tabs .tab-box .container {\n  width: 100% !important;\n  min-width: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  display: flex !important;\n  align-items: stretch !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"] .works-list #opusTab .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  width: 100% !important;\n  min-width: 0 !important;\n  height: 36px !important;\n  margin: 0 !important;\n  padding: 0 8px !important;\n  justify-content: center !important;\n  text-align: center !important;\n  font-size: 13px !important;\n  line-height: 1.2 !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  box-sizing: border-box !important;\n}\n\n/* OreUI 作品榜单多行矩阵中统一等高 36px，未选态保留立体浅石边，选中态等高沉绿白条，彻底齐平不参差 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .works-list #opusTab .tabs .tab-box .MC_linkListC_tile:not(.active),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .works-list #opusTab .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active) {\n  height: 36px !important;\n  margin: 0 !important;\n  padding: 0 8px 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .works-list #opusTab .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .works-list #opusTab .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  height: 36px !important;\n  margin: 0 !important;\n  padding: 2px 8px 0 !important;\n  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.25), inset 0 -2px 0 #1f5c10 !important;\n}\n\n/* 作品榜单主页面 (.listView) 标签页字号与 OreUI 4px 按压落差 */\nhtml[data-mcdev-enabled=\"true\"] .listView .tabs .tab-box .MC_linkListC_tile,\nhtml[data-mcdev-enabled=\"true\"] .listView .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  height: 36px !important;\n  min-width: auto !important;\n  width: auto !important;\n  padding: 0 14px !important;\n  line-height: 1.2 !important;\n  font-size: 13.5px !important;\n  white-space: nowrap !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .listView .tabs .tab-box .MC_linkListC_tile:not(.active),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .listView .tabs .tab-box .tab-item:not(.nav):not(.transparent):not(.active) {\n  height: 38px !important;\n  padding: 0 14px 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .listView .tabs .tab-box .MC_linkListC_tile.active,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .listView .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  height: 34px !important;\n  margin-top: 4px !important;\n  padding: 0 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .works-list .tabs .tab-box .MC_linkListC_tile span,\nhtml[data-mcdev-enabled=\"true\"] .works-list .tabs .tab-box .tab-item:not(.nav):not(.transparent) span,\nhtml[data-mcdev-enabled=\"true\"] .works-list .tabs .tab-box .tab-item .tab-item-title,\nhtml[data-mcdev-enabled=\"true\"] .listView .tabs .tab-box .MC_linkListC_tile span,\nhtml[data-mcdev-enabled=\"true\"] .listView .tabs .tab-box .tab-item:not(.nav):not(.transparent) span,\nhtml[data-mcdev-enabled=\"true\"] .listView .tabs .tab-box .tab-item .tab-item-title {\n  height: auto !important;\n  font-size: inherit !important;\n  line-height: 1.2 !important;\n  white-space: nowrap !important;\n}\n\n/* 清除作品榜单外层 .main 残留原站浅黄背景 */\nhtml[data-mcdev-enabled=\"true\"] .works-list .main,\nhtml[data-mcdev-enabled=\"true\"] .listView .main {\n  background-color: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_dialog,\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_dialog_label,\nhtml[data-mcdev-enabled=\"true\"] .MC_FeaturesTable_modal_dialog_desc {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-color: var(--mcdev-border-strong) !important;\n}\n\n/* --------------------------------------------------------------------------\n   2. 通用表单卡片 / 上架与资源管理 / 发布与编辑页 / 折扣特卖 / 玩家反馈管理\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .auto-card {\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  overflow: hidden;\n  margin-bottom: 16px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .auto-card,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .auto-card {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .card-header,\nhtml[data-mcdev-enabled=\"true\"] .edit-head {\n  background-color: var(--mcdev-table-header-bg) !important;\n  background-image: var(--mcdev-table-header-image, none) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-border-subtle) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .card-content,\nhtml[data-mcdev-enabled=\"true\"] .edit-con {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* 修复发布编辑页只读卡片 .card-disable::before 黑色遮罩与辅助说明文字低对比度 */\nhtml[data-mcdev-enabled=\"true\"] .card-content p,\nhtml[data-mcdev-enabled=\"true\"] .card-content .tip,\nhtml[data-mcdev-enabled=\"true\"] .card-content .desc {\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .card-disable::before {\n  background-color: rgba(255, 255, 255, 0.36) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .card-disable::before {\n  background-color: rgba(0, 0, 0, 0.24) !important;\n}\n\n/* 彻底修复折扣特卖页 (#/activity) 黑底 .edit-con-info、白色标题/状态字与残留绿字 */\nhtml[data-mcdev-enabled=\"true\"] .edit-con .edit-con-info,\nhtml[data-mcdev-enabled=\"true\"] .edit-con-info {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .edit-con .edit-con-info *,\nhtml[data-mcdev-enabled=\"true\"] .edit-con .edit-con-title,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header h1,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header h2,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header h3,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header p,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header div,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header span {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] :not(.Edit) > .edit-con > div > span:not(.tag):not(.button),\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header .time,\nhtml[data-mcdev-enabled=\"true\"] .edit-con.activity_header .sub-title {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .edit-con .add,\nhtml[data-mcdev-enabled=\"true\"] .edit-con p.add,\nhtml[data-mcdev-enabled=\"true\"] .edit-con span.add {\n  color: var(--mcdev-link) !important;\n  cursor: pointer;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .edit-con .add:hover {\n  color: var(--mcdev-link-hover) !important;\n  text-decoration: underline;\n}\n\n/* 折扣特卖下方合辑/秒杀列标题（修复浅色主题白字隐形） */\nhtml[data-mcdev-enabled=\"true\"] .bundle-col-title,\nhtml[data-mcdev-enabled=\"true\"] .flashsale-col-title,\nhtml[data-mcdev-enabled=\"true\"] .bundle-row .bundle-col-title,\nhtml[data-mcdev-enabled=\"true\"] .flashsale-row .flashsale-col-title {\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .configWrapper,\nhtml[data-mcdev-enabled=\"true\"] .feedbackManagement {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n  border-bottom-color: var(--mcdev-border-subtle) !important;\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .configWrapper .configText,\nhtml[data-mcdev-enabled=\"true\"] .text-page-pe {\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* 修复玩家反馈表格右侧操作列按钮裁切 */\nhtml[data-mcdev-enabled=\"true\"] .feedbackManagement .el-table__header,\nhtml[data-mcdev-enabled=\"true\"] .feedbackManagement .el-table__body {\n  width: 100% !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .feedbackManagement .el-table .cell {\n  overflow: visible !important;\n  padding-left: 6px !important;\n  padding-right: 6px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .btn-operate {\n  min-width: 60px !important;\n}\n\n/* --------------------------------------------------------------------------\n   3. 数据分析（#/dataAnalysis/*）与 ECharts Canvas 浅色自适应\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .Edit {\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  overflow: hidden;\n  margin-top: 12px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .Edit,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .Edit {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .header {\n  background: transparent !important;\n  border-bottom: 1px solid var(--mcdev-border-hairline) !important;\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .header .content {\n  color: var(--mcdev-text-muted) !important;\n  cursor: pointer;\n  transition: color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .header .content:hover {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .header .currentTime {\n  color: var(--mcdev-link) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .line {\n  background-color: var(--mcdev-border-hairline) !important;\n}\n\n/* 指标筛选胶囊与对比工具按钮（统一 10px 间距、舒展高度 34px、强制匹配清晰文字色） */\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-buttons {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .tag,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-buttons .button,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .add {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: auto !important;\n  white-space: nowrap !important;\n  height: auto !important;\n  min-height: 34px !important;\n  line-height: 1.2 !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  margin: 0 !important;\n  padding: 6px 14px calc(6px + var(--mcdev-btn-bottom-pad)) !important;\n  background: var(--mcdev-secondary-bg) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-secondary-border) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: var(--mcdev-btn-secondary-shadow) !important;\n  opacity: 1 !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, box-shadow 0.12s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .tag *,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-buttons .button *,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .add * {\n  color: var(--mcdev-text-on-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .Edit .edit-con .tags .tag {\n  border-radius: 999px !important;\n  padding: 6px 16px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .tag:not(.currentTag):hover,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-buttons .button:hover,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .add:hover {\n  background: var(--mcdev-secondary-hover) !important;\n  color: var(--mcdev-text-on-secondary) !important;\n  border-color: var(--mcdev-primary) !important;\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .Edit .edit-con .tags .tag:not(.currentTag):hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .Edit .edit-con .compare .compare-buttons .button:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .Edit .edit-con .compare .add:hover {\n  border-color: #1e1e1f !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag {\n  background: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border-color: var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag:hover {\n  background: var(--mcdev-primary-hover) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border-color: var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-btn-primary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag *,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag:hover,\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .tags .currentTag:hover * {\n  color: var(--mcdev-text-on-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .Edit .edit-con .tags .currentTag,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .Edit .edit-con .tags .currentTag:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .Edit .edit-con .tags .currentTag,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .Edit .edit-con .tags .currentTag:hover {\n  border-color: transparent !important;\n}\n\n/* 数据分析对比作品标签：统一 Flex 换行对齐，消除原站灰黑左框与直角竖条捅出圆角，改用精致圆点色标 + 清晰细矢量关闭图标 */\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-details {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 10px !important;\n  margin-top: 12px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .compare-details .add {\n  height: 34px !important;\n  min-height: 34px !important;\n  margin: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  height: 34px !important;\n  margin: 0 !important;\n  padding: 0 10px 0 11px !important;\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  overflow: hidden !important;\n  box-sizing: border-box !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  border-color: var(--mcdev-border-strong) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .color {\n  position: static !important;\n  width: 9px !important;\n  height: 9px !important;\n  min-width: 9px !important;\n  border-radius: 50% !important;\n  margin: 0 !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .Edit .edit-con .compare .itemDataTrace .color,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"industrial-slate\"] .Edit .edit-con .compare .itemDataTrace .color {\n  width: 8px !important;\n  height: 8px !important;\n  min-width: 8px !important;\n  border-radius: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .compare-content {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  color: var(--mcdev-text-primary) !important;\n  line-height: 1.2 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .compare-content .common-text-limit-1 {\n  padding-right: 0 !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .deletItem {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 18px !important;\n  height: 18px !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  flex-shrink: 0 !important;\n  transition: background-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .deletItem:hover {\n  background-color: rgba(202, 54, 54, 0.14) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .deletItem .icon-close {\n  display: inline-block !important;\n  width: 12px !important;\n  height: 12px !important;\n  margin: 0 !important;\n  background-image: none !important;\n  background-color: var(--mcdev-text-muted) !important;\n  filter: none !important;\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6' stroke='%23000' stroke-width='1.7' stroke-linecap='round'/%3E%3C/svg%3E\") !important;\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6' stroke='%23000' stroke-width='1.7' stroke-linecap='round'/%3E%3C/svg%3E\") !important;\n  -webkit-mask-repeat: no-repeat !important;\n  mask-repeat: no-repeat !important;\n  -webkit-mask-position: center !important;\n  mask-position: center !important;\n  -webkit-mask-size: 12px 12px !important;\n  mask-size: 12px 12px !important;\n  transition: background-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .Edit .edit-con .compare .itemDataTrace .deletItem:hover .icon-close {\n  background-color: var(--mcdev-danger-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .Edit canvas,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] [_echarts_instance_] canvas {\n  filter: invert(0.92) hue-rotate(180deg) contrast(1.06) saturate(1.18) !important;\n  border-radius: var(--mcdev-radius-md);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .Edit canvas,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] [_echarts_instance_] canvas {\n  background-color: var(--mcdev-bg-surface-sunken);\n  border: 1px solid var(--mcdev-border-hairline);\n  border-radius: var(--mcdev-radius-md);\n}\n\n/* 收益结算页顶部个税与结算提醒横幅（彻底消除浅色主题纯黑底块） */\nhtml[data-mcdev-enabled=\"true\"] .head-title-box,\nhtml[data-mcdev-enabled=\"true\"] .head-title-box.el-row {\n  background-color: var(--mcdev-primary-soft) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  padding: 12px 16px !important;\n  margin-bottom: 14px !important;\n  line-height: 1.6 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .head-title-box .head-title,\nhtml[data-mcdev-enabled=\"true\"] .head-title-box a.head-title {\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 500 !important;\n  line-height: 1.6 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .head-title-box a.head-title:hover {\n  color: var(--mcdev-link) !important;\n}\n\n/* 作品推广券页空状态（修复浅色主题白底白字与暗色主题低对比暗棕文字） */\nhtml[data-mcdev-enabled=\"true\"] .empty-container .text-empty-title {\n  color: var(--mcdev-text-primary) !important;\n  font-weight: 600 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .empty-container .text-empty-des,\nhtml[data-mcdev-enabled=\"true\"] .empty-container .text-empty-des p {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .empty-container .text-empty-des a {\n  color: var(--mcdev-link) !important;\n  font-weight: 600 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .empty-container .text-empty-des a:hover {\n  color: var(--mcdev-link-hover) !important;\n  text-decoration: underline !important;\n}\n\n/* --------------------------------------------------------------------------\n   4. 作品榜单（#/statistics/depWorkList）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .listView .list-box {\n  background-color: var(--mcdev-bg-surface) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  overflow: hidden;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .listView .list-box,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .listView .list-box {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .listView .list-box .list-title {\n  background-color: var(--mcdev-table-header-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n  font-weight: 700 !important;\n  margin-bottom: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .listView .header,\nhtml[data-mcdev-enabled=\"true\"] .works-list .header {\n  background: var(--mcdev-bg-surface-alt) !important;\n  color: var(--mcdev-text-secondary) !important;\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .listView .details,\nhtml[data-mcdev-enabled=\"true\"] .works-list .details {\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n  color: var(--mcdev-text-primary) !important;\n  background-color: transparent !important;\n  transition: background-color 0.12s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .listView .details:hover,\nhtml[data-mcdev-enabled=\"true\"] .works-list .details:hover {\n  background-color: var(--mcdev-table-row-hover-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .top-details {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 22px !important;\n  height: 22px !important;\n  line-height: 1 !important;\n  background-image: none !important;\n  background-color: #eab308 !important;\n  color: #1e1e1f !important;\n  font-weight: 800 !important;\n  font-size: 12px !important;\n  border: 1.5px solid #926800 !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.55);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .down {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .down > i {\n  border-top-color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .down {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .down > i {\n  border-top-color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .down {\n  color: #945d32 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .down > i {\n  border-top-color: #945d32 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .up {\n  color: #ff9885 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .up > i {\n  border-bottom-color: #ff9885 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .up {\n  color: #c83222 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .up > i {\n  border-bottom-color: #c83222 !important;\n}\n\n/* --------------------------------------------------------------------------\n   5. 账号管理 / 等级 / 贡献 / 信用分（#/level，彻底清除上方黑底板与右端裁切）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .body,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container,\nhtml[data-mcdev-enabled=\"true\"] .score-container {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Theme_Legends,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Bg_Core__off-black,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_TabsA,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tabpanels,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_container,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tablist,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tabpanels,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tablist_container {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist {\n  max-width: 100% !important;\n  overflow: visible !important;\n  padding: 2px 0 12px !important;\n  border-bottom: 1px solid var(--mcdev-border-subtle) !important;\n  margin-bottom: 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_TabsA::before,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_TabsA::after,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist::after,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tabpanels::before,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tabpanels::after,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tabpanels_panel::before {\n  display: none !important;\n  content: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container hr,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Divider {\n  border-color: var(--mcdev-border-subtle) !important;\n  background-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_container {\n  display: flex !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 8px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tablist_tab {\n  min-width: 108px !important;\n  width: auto !important;\n  height: auto !important;\n  min-height: 58px !important;\n  padding: 8px 16px !important;\n  flex: 0 1 auto !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .container .MC_Tabs_tablist_tab,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .MC_Tabs_tablist_tab {\n  min-width: auto !important;\n  min-height: 44px !important;\n  padding: 6px 12px !important;\n  font-size: 13px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_tab .level_tab_btn {\n  width: auto !important;\n  height: auto !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_tab p,\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist_tab span,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tablist_tab p,\nhtml[data-mcdev-enabled=\"true\"] .body .MC_Tabs_tablist_tab span {\n  white-space: nowrap;\n  height: auto !important;\n  line-height: 1.35 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .container .MC_Tabs_tablist .btn {\n  width: auto !important;\n  height: auto !important;\n  margin-left: auto !important;\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent,\nhtml[data-mcdev-enabled=\"true\"] .body .level,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  padding: 20px 24px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .body .userContent,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .body .level,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .contribute-container .contribute,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .score-container .score,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .body .userContent,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .body .level,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .contribute-container .contribute,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .score-container .score {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent p,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .authInfo,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .authInfo *:not(.MC_Button_Primary):not(.MC_Button_Primary *):not(.el-button):not(.el-button *):not(button):not(button *) {\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* 账号管理与竞拍页「退回竞拍保证金」行内按钮：垂直居中对齐、尺寸小巧得体、强制匹配清晰字色 */\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .el-row:has(.backDeposit) {\n  display: flex !important;\n  align-items: center !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .backDeposit > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .calendar .deposit .backDeposit > .MC_Button_Primary {\n  min-height: 28px !important;\n  height: auto !important;\n  padding: 4px 12px calc(4px + var(--mcdev-btn-bottom-pad)) !important;\n  font-size: 12.5px !important;\n  color: var(--mcdev-text-on-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .backDeposit > .MC_Button_Primary *,\nhtml[data-mcdev-enabled=\"true\"] .calendar .deposit .backDeposit > .MC_Button_Primary * {\n  color: var(--mcdev-text-on-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .line {\n  background-color: var(--mcdev-border-hairline) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .tax-desc,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .behavior,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .remainDay_text,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-exp .light {\n  color: var(--mcdev-text-muted) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .modify,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .qqmodify,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .upload-text,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .remainDay_text_green {\n  color: var(--mcdev-link) !important;\n  cursor: pointer;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .modify:hover,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .qqmodify:hover,\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .upload-text:hover {\n  color: var(--mcdev-link-hover) !important;\n  text-decoration: underline;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .blue {\n  color: var(--mcdev-info-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .authInfo,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-notice,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-explain,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .text-tip,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-explain,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain,\nhtml[data-mcdev-enabled=\"true\"] .alert-instruction {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n}\n\n/* 账号管理全子页（基础等级 / 月度能力贡献 / 信用分 / 协作成员管理）彻底清除浅色主题隐形白字、原站绿字与黑底块 */\nhtml[data-mcdev-enabled=\"true\"] .body .level p,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-explain p,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-explain li,\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-explain strong,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute p,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-details p,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-explain p,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-explain li,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-explain strong,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score p,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain p,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain li,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain strong,\nhtml[data-mcdev-enabled=\"true\"] .members .has-hr h5,\nhtml[data-mcdev-enabled=\"true\"] .members .has-hr p,\nhtml[data-mcdev-enabled=\"true\"] .members .has-hr b {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .level .level-explain .lightgrey,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .contribute .contribute-explain .lightgrey,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain .lightgrey,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .score-explain .lightgrey p,\nhtml[data-mcdev-enabled=\"true\"] .score-container .score .line2,\nhtml[data-mcdev-enabled=\"true\"] .members .has-hr h5 {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .level a,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container a,\nhtml[data-mcdev-enabled=\"true\"] .score-container a {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .level a:hover,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container a:hover,\nhtml[data-mcdev-enabled=\"true\"] .score-container a:hover {\n  color: var(--mcdev-link-hover) !important;\n}\n\n/* 月度能力贡献榜：月份徽章随主题色、清除前三名黑底行与榜单白底白字/原站绿分数 */\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .edit-head .header-time {\n  background-image: none !important;\n  background-color: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  padding: 0 14px !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table__body .el-table__row,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table__body .el-table__row > td {\n  background-image: none !important;\n  background-color: var(--mcdev-table-row-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table__body .el-table__row:nth-child(even),\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table__body .el-table__row:nth-child(even) > td {\n  background-color: var(--mcdev-table-row-alt-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table__body .el-table__row:hover > td {\n  background-color: var(--mcdev-table-row-hover-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.details,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.ranks {\n  color: var(--mcdev-text-primary) !important;\n}\n\n/* 前三名红/黄/蓝皇冠图标上的白色名次数字保持醒目白色 */\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.ranks.top-1,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.ranks.top-2,\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.ranks.top-3 {\n  color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .contribute-container .el-table .table-text.scores {\n  color: var(--mcdev-link) !important;\n  font-weight: 700 !important;\n}\n\n/* 信用分「信用极好」状态徽章 */\nhtml[data-mcdev-enabled=\"true\"] .score-container .scoreStatus.great {\n  color: #ffffff !important;\n  font-weight: 700 !important;\n}\n\n/* 协作成员管理：卡片化容器、消除搜索框原站深灰双层框、防止右侧「删除」按钮裁切 */\nhtml[data-mcdev-enabled=\"true\"] .members {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  padding: 20px 24px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .members,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .members,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"custom\"] .members {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .has-hr {\n  border-bottom-color: var(--mcdev-border-hairline) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .search-input.el-input-group {\n  background-color: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .search-input .el-input__inner {\n  border-top-right-radius: 0 !important;\n  border-bottom-right-radius: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .search-input .el-input-group__append {\n  border-top-left-radius: 0 !important;\n  border-bottom-left-radius: 0 !important;\n  border-left: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .el-table__header,\nhtml[data-mcdev-enabled=\"true\"] .members .el-table__body {\n  width: 100% !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .members .el-table .cell {\n  overflow: visible !important;\n  padding-left: 8px !important;\n  padding-right: 8px !important;\n}\n\n/* 手机端账号管理：单行水平对齐，避免标签列过窄导致两字折行或字段落行 */\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent {\n  padding: 16px 14px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent .el-row {\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  align-items: baseline !important;\n  gap: 8px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent .el-row::before,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent .el-row::after {\n  display: none !important;\n  content: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent .el-row > [class*=\"el-col-\"]:first-child {\n  flex: 0 0 108px !important;\n  width: 108px !important;\n  float: none !important;\n  text-align: right !important;\n  white-space: normal !important;\n  line-height: 1.5 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .body .userContent .el-row > [class*=\"el-col-\"]:not(:first-child) {\n  flex: 1 1 auto !important;\n  width: auto !important;\n  min-width: 0 !important;\n  float: none !important;\n  word-break: break-word !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .body .userContent .userinfo-box {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\n/* --------------------------------------------------------------------------\n   6. 作品活动 / 推广位日历 / 秒杀 / 保证金\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .header,\nhtml[data-mcdev-enabled=\"true\"] .app-main .title:not(.el-dialog__title) {\n  background-image: none !important;\n  background-color: var(--mcdev-table-header-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n  border-radius: var(--mcdev-radius-lg) var(--mcdev-radius-lg) 0 0 !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main > div > .header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main .title:not(.el-dialog__title),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main > div > .header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main .title:not(.el-dialog__title) {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main,\nhtml[data-mcdev-enabled=\"true\"] .calendar,\nhtml[data-mcdev-enabled=\"true\"] .box-deposit {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  box-sizing: border-box !important;\n}\n\n/* 上架与资源管理 / 玩家反馈 / 收益管理等列表主卡片：补充舒展内边距，避免公告文字与工具栏按钮贴边 */\nhtml[data-mcdev-enabled=\"true\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main {\n  padding: 18px 20px 22px !important;\n}\n\n/* 修复原站 .work-container 与 .main 写死 height: 100% 导致加载空态时卡片向下溢出叠穿页脚 .footer */\nhtml[data-mcdev-enabled=\"true\"] .app-main > .work-container,\nhtml[data-mcdev-enabled=\"true\"] .app-main > .work-container > .main {\n  height: auto !important;\n}\n\n/* 异步路由与 /users/me 鉴权等待期间的零侵入拟真骨架屏（一旦 Vue 挂载子元素立即 0ms 自动卸载） */\n@keyframes mcdev-skeleton-breathe {\n  0%, 100% {\n    opacity: 0.92;\n  }\n  50% {\n    opacity: 0.48;\n  }\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main > .work-container > .main:not(:has(*)),\nhtml[data-mcdev-enabled=\"true\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*)) {\n  position: relative !important;\n  min-height: 460px !important;\n  overflow: hidden !important;\n  --mcdev-skel-bar: rgba(15, 23, 42, 0.085);\n  --mcdev-skel-soft: rgba(15, 23, 42, 0.048);\n  --mcdev-skel-line: rgba(15, 23, 42, 0.06);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .app-main > .work-container > .main:not(:has(*)),\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*)) {\n  --mcdev-skel-bar: rgba(255, 255, 255, 0.1);\n  --mcdev-skel-soft: rgba(255, 255, 255, 0.055);\n  --mcdev-skel-line: rgba(255, 255, 255, 0.07);\n}\n\n/* 骨架屏结构层：模拟顶部说明条 + 筛选工具栏 + 表头 + 5 行列表数据 */\nhtml[data-mcdev-enabled=\"true\"] .app-main > .work-container > .main:not(:has(*))::before,\nhtml[data-mcdev-enabled=\"true\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*))::before {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 20px 22px 22px !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  pointer-events: none !important;\n  background-repeat: no-repeat !important;\n  background-image:\n    /* 顶部公告提示短条 */\n    linear-gradient(var(--mcdev-skel-soft), var(--mcdev-skel-soft)),\n    /* 筛选栏：输入框 1 / 输入框 2 / 搜索按钮 / 主操作按钮 */\n    linear-gradient(var(--mcdev-skel-bar), var(--mcdev-skel-bar)),\n    linear-gradient(var(--mcdev-skel-bar), var(--mcdev-skel-bar)),\n    linear-gradient(var(--mcdev-skel-soft), var(--mcdev-skel-soft)),\n    linear-gradient(var(--mcdev-primary-soft), var(--mcdev-primary-soft)),\n    /* 表头条 */\n    linear-gradient(var(--mcdev-skel-bar), var(--mcdev-skel-bar)),\n    /* 5 行表格内容骨架 + 细分割线 */\n    repeating-linear-gradient(\n      to bottom,\n      transparent 0px,\n      transparent 14px,\n      var(--mcdev-skel-soft) 14px,\n      var(--mcdev-skel-soft) 36px,\n      transparent 36px,\n      transparent 53px,\n      var(--mcdev-skel-line) 53px,\n      var(--mcdev-skel-line) 54px\n    ) !important;\n  background-size:\n    420px 16px,\n    232px 36px,\n    192px 36px,\n    92px 36px,\n    126px 36px,\n    100% 40px,\n    100% 270px !important;\n  background-position:\n    0 2px,\n    0 34px,\n    246px 34px,\n    452px 34px,\n    100% 34px,\n    0 92px,\n    0 136px !important;\n  animation: mcdev-skeleton-breathe 1.5s ease-in-out infinite !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .app-main > .work-container > .main:not(:has(*))::before,\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*))::before {\n  background-size:\n    72% 14px,\n    56% 34px,\n    0 0,\n    0 0,\n    36% 34px,\n    100% 36px,\n    100% 216px !important;\n  background-position:\n    0 2px,\n    0 30px,\n    0 0,\n    0 0,\n    100% 30px,\n    0 82px,\n    0 124px !important;\n}\n\n/* 居中柔和加载状态浮标：明确告知正在拉取数据，消除“白屏卡死”错觉 */\nhtml[data-mcdev-enabled=\"true\"] .app-main > .work-container > .main:not(:has(*))::after,\nhtml[data-mcdev-enabled=\"true\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*))::after {\n  content: \"正在加载资源数据，请稍候…\" !important;\n  position: absolute !important;\n  top: 54% !important;\n  left: 50% !important;\n  transform: translate(-50%, -50%) !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  padding: 10px 18px 10px 40px !important;\n  background-color: var(--mcdev-bg-surface) !important;\n  background-repeat: no-repeat !important;\n  background-position: 14px center !important;\n  background-size: 16px 16px !important;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Ccircle cx='12' cy='12' r='9' stroke='%238896a6' stroke-opacity='0.28' stroke-width='3'/%3E%3Cpath d='M21 12a9 9 0 0 0-9-9' stroke='%236b7c93' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='0.85s' repeatCount='indefinite'/%3E%3C/path%3E%3C/svg%3E\") !important;\n  color: var(--mcdev-text-secondary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-subtle) !important;\n  border-left: 3px solid var(--mcdev-primary) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  letter-spacing: 0.02em !important;\n  white-space: nowrap !important;\n  pointer-events: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .app-main > .work-container > .main:not(:has(*))::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*))::after {\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Ccircle cx='12' cy='12' r='9' stroke='%23ffffff' stroke-opacity='0.2' stroke-width='3'/%3E%3Cpath d='M21 12a9 9 0 0 0-9-9' stroke='%23e2e8f0' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='0.85s' repeatCount='indefinite'/%3E%3C/path%3E%3C/svg%3E\") !important;\n}\n\n/* OreUI 1:1 还原官方 Spinner（8 帧离散像素白环）+ 标准像素黑框斜角浮层卡片，移除现代左侧彩条 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .app-main > .work-container > .main:not(:has(*))::after,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"oreui\"] .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*))::after {\n  padding: 12px 20px 12px 44px !important;\n  background-color: #48494a !important;\n  background-position: 16px center !important;\n  background-size: 16px 16px !important;\n  background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%208%208%22%20shape-rendering%3D%22crispEdges%22%20fill%3D%22%23ffffff%22%3E%3Cpath%20d%3D%22M2%200h1v1h-1zM3%200h1v1h-1zM4%200h1v1h-1zM5%200h1v1h-1zM6%201h1v1h-1zM7%202h1v1h-1zM7%203h1v1h-1zM7%204h1v1h-1zM7%205h1v1h-1z%22%20opacity%3D%221%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%221%3B0%3B0%3B0%3B0%3B0%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M5%200h1v1h-1zM6%201h1v1h-1zM7%202h1v1h-1zM7%203h1v1h-1zM7%204h1v1h-1zM7%205h1v1h-1zM6%206h1v1h-1zM5%207h1v1h-1zM4%207h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B1%3B0%3B0%3B0%3B0%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%202h1v1h-1zM7%203h1v1h-1zM7%204h1v1h-1zM7%205h1v1h-1zM6%206h1v1h-1zM5%207h1v1h-1zM4%207h1v1h-1zM3%207h1v1h-1zM2%207h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B1%3B0%3B0%3B0%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%205h1v1h-1zM6%206h1v1h-1zM5%207h1v1h-1zM4%207h1v1h-1zM3%207h1v1h-1zM2%207h1v1h-1zM1%206h1v1h-1zM0%205h1v1h-1zM0%204h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B0%3B1%3B0%3B0%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M5%207h1v1h-1zM4%207h1v1h-1zM3%207h1v1h-1zM2%207h1v1h-1zM1%206h1v1h-1zM0%205h1v1h-1zM0%204h1v1h-1zM0%203h1v1h-1zM0%202h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B0%3B0%3B1%3B0%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M2%207h1v1h-1zM1%206h1v1h-1zM0%205h1v1h-1zM0%204h1v1h-1zM0%203h1v1h-1zM0%202h1v1h-1zM1%201h1v1h-1zM2%200h1v1h-1zM3%200h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B0%3B0%3B0%3B1%3B0%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M0%205h1v1h-1zM0%204h1v1h-1zM0%203h1v1h-1zM0%202h1v1h-1zM1%201h1v1h-1zM2%200h1v1h-1zM3%200h1v1h-1zM4%200h1v1h-1zM5%200h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B0%3B0%3B0%3B0%3B1%3B0%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M0%202h1v1h-1zM1%201h1v1h-1zM2%200h1v1h-1zM3%200h1v1h-1zM4%200h1v1h-1zM5%200h1v1h-1zM6%201h1v1h-1zM7%202h1v1h-1zM7%203h1v1h-1z%22%20opacity%3D%220%22%3E%3Canimate%20attributeName%3D%22opacity%22%20values%3D%220%3B0%3B0%3B0%3B0%3B0%3B0%3B1%22%20dur%3D%220.8s%22%20calcMode%3D%22discrete%22%20repeatCount%3D%22indefinite%22%2F%3E%3C%2Fpath%3E%3C%2Fsvg%3E\") !important;\n  image-rendering: pixelated !important;\n  border: 2px solid #1e1e1f !important;\n  border-radius: 0 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45) !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.16), inset -2px -2px 0 rgba(0, 0, 0, 0.28), 0 4px 0 #1e1e1f !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .app-main > .work-container > .main:not(:has(*)),\nhtml[data-mcdev-enabled=\"true\"] .app-wrapper.mobile .app-main > div:not(.list):not(.works-list):not(.listView) > .main:not(:has(*)) {\n  min-height: 360px !important;\n}\n\n/* 列表卡片顶部公告说明文字与下方筛选栏保持清晰呼吸间距 */\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main .autoTableStyle > .link,\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main .autoTableStyle > p {\n  margin: 0 0 12px !important;\n  line-height: 1.75 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main .autoTableStyle > .link p {\n  margin: 0 0 4px !important;\n  line-height: 1.75 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main .autoTableStyle > .link p:last-child {\n  margin-bottom: 0 !important;\n}\n\n/* 消除收益管理顶区叠加外边距，保持统一顶距 */\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main > .cont-header {\n  margin-top: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .app-main > div > .main,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .calendar,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .box-deposit,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .app-main > div > .main,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .calendar,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .box-deposit {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .app-main > div > .main ul > li,\nhtml[data-mcdev-enabled=\"true\"] .app-main .main li {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .module_activity .title .activity_name,\nhtml[data-mcdev-enabled=\"true\"] .module_activity .contents .text,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .detail_main .title .activity_name {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .module_activity .title .time,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .detail_main .title .datetime {\n  color: var(--mcdev-text-muted) !important;\n}\n\n/* 活动详情页（#/module_activity/:id）：整体卡片化、彻底移除 .edit-con .text 写死的 #3f3f3f 黑底与隐形白字 */\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .box-module,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .moduleTabs,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .module-table {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-card-shadow) !important;\n  padding-top: 0 !important;\n  margin-top: 18px !important;\n  overflow: hidden !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .activity_detail .box-module,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .activity_detail .moduleTabs,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .activity_detail .module-table,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .activity_detail .box-module,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .activity_detail .moduleTabs,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .activity_detail .module-table {\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-head {\n  margin-top: 0 !important;\n  border-radius: 0 !important;\n  border-left: none !important;\n  border-right: none !important;\n  border-top: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .detail_main .title {\n  display: flex !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 12px !important;\n  padding: 12px 20px !important;\n  margin-bottom: 12px !important;\n  background-color: var(--mcdev-table-header-bg) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text,\nhtml[data-mcdev-enabled=\"true\"] .box-module .edit-con .text,\nhtml[data-mcdev-enabled=\"true\"] .moduleTabs .edit-con .text,\nhtml[data-mcdev-enabled=\"true\"] .module-table .edit-con .text {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  line-height: 1.75 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text p,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text span,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text div,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text li,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text strong,\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text font,\nhtml[data-mcdev-enabled=\"true\"] .box-module .edit-con .text p,\nhtml[data-mcdev-enabled=\"true\"] .moduleTabs .edit-con .text p {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text a {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .edit-con .text a:hover {\n  color: var(--mcdev-link-hover) !important;\n  text-decoration: underline !important;\n}\n\n/* 活动详情页报名分组标签与表格容器间距适配 */\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .moduleTabs .el-tabs__item {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .activity_detail .moduleTabs .el-tabs__item.is-active {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .main .contents,\nhtml[data-mcdev-enabled=\"true\"] .module_activity .contents,\nhtml[data-mcdev-enabled=\"true\"] .app-main .contents {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .main .contents:hover,\nhtml[data-mcdev-enabled=\"true\"] .module_activity .contents:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n  border-color: var(--mcdev-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-header {\n  background-color: var(--mcdev-table-header-bg) !important;\n  color: var(--mcdev-text-secondary) !important;\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main {\n  border-bottom: 1px solid var(--mcdev-table-border) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-detail .day,\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-handle .no-deep,\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-handle .handles {\n  background-color: var(--mcdev-table-row-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-bottom: 1px solid var(--mcdev-table-border);\n  transition: background-color 0.12s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-detail .day:hover {\n  background-color: var(--mcdev-table-row-hover-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-detail .deep,\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-handle .deep {\n  background-color: var(--mcdev-table-row-alt-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-detail .other {\n  color: var(--mcdev-text-disabled) !important;\n  opacity: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .calendar-main .calendar-handle {\n  border-right: none !important;\n  border-left: 1px solid var(--mcdev-table-border) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .deposit,\nhtml[data-mcdev-enabled=\"true\"] .box-deposit .text {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-secondary) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .box-deposit .text p,\nhtml[data-mcdev-enabled=\"true\"] .box-deposit .depositAmount p,\nhtml[data-mcdev-enabled=\"true\"] .box-deposit .depositTip {\n  color: var(--mcdev-text-secondary) !important;\n  opacity: 1 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .box-deposit .depositAmount .money {\n  color: var(--mcdev-link) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .calendar .tip,\nhtml[data-mcdev-enabled=\"true\"] .calendar .tip span {\n  color: var(--mcdev-text-secondary) !important;\n  opacity: 1 !important;\n}\n\n/* --------------------------------------------------------------------------\n   7. 系统消息（邮箱） & 问题与反馈中心 & 协议弹窗\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .mail-main,\nhtml[data-mcdev-enabled=\"true\"] .mail-container .mail-main {\n  color: var(--mcdev-text-primary) !important;\n  background-color: var(--mcdev-bg-surface) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-tab,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-tab {\n  gap: 12px !important;\n  align-items: center !important;\n  margin-bottom: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab {\n  min-width: 72px !important;\n  height: 34px !important;\n  padding: 0 12px !important;\n  font-size: 13px !important;\n}\n\n/* [OreUI] 邮箱分类标签同步还原官方 core/Toggles 样式 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort {\n  gap: 0 !important;\n  align-items: flex-end !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab {\n  position: relative !important;\n  height: 36px !important;\n  padding: 0 12px 4px !important;\n  margin-left: -2px !important;\n  border-radius: 0 !important;\n  background-color: #d0d1d4 !important;\n  color: #1e1e1f !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.65), inset -2px 0 0 rgba(255, 255, 255, 0.4) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab:first-child {\n  margin-left: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab:not([aria-selected=\"true\"]):hover {\n  background-color: #b1b2b5 !important;\n  color: #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.22), inset -2px 0 0 rgba(255, 255, 255, 0.14) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab[aria-selected=\"true\"] {\n  height: 32px !important;\n  margin-top: 4px !important;\n  padding: 0 12px !important;\n  background-color: #3c8527 !important;\n  color: #ffffff !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.2), inset -2px -2px 0 rgba(255, 255, 255, 0.1) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab[aria-selected=\"true\"]::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 24px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n}\n\n/* [简白 / 暗黑 / 木纹] 邮箱分类标签各自同步对应主题风格 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab {\n  border-radius: 999px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort {\n  gap: 2px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab {\n  border-radius: 3px 3px 0 0 !important;\n  background-color: #2d2d2d !important;\n  border-color: #363636 !important;\n  color: #a6a6a6 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab[aria-selected=\"true\"] {\n  background-color: #252526 !important;\n  color: #ffffff !important;\n  border-color: #3c3c3c !important;\n  border-top: 2px solid var(--mcdev-nav-indicator) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mail-main .mail-box .mail-header .mail-tab .mail-sort .MC_Tabs_tablist_tab {\n  border-radius: 12px !important;\n}\n\n/* 邮箱操作栏：舒展内边距、清晰按钮高度与禁用态高对比字色 */\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate {\n  padding: 8px 12px !important;\n  gap: 10px !important;\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  margin-bottom: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .MC_Button_Primary {\n  min-height: 30px !important;\n  padding: 4px 12px calc(4px + var(--mcdev-btn-bottom-pad)) !important;\n  font-size: 13px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .disable-class,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .disable-class > .MC_Button_Primary,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .disable-class > .MC_Button_Primary *,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .is-disabled span {\n  color: var(--mcdev-disabled-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .disable-class > .MC_Button_Primary {\n  background: var(--mcdev-disabled-bg) !important;\n  border-color: var(--mcdev-disabled-border) !important;\n  box-shadow: var(--mcdev-disabled-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-detail,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .empty-information,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .empty-img-box,\nhtml[data-mcdev-enabled=\"true\"] .mail-container .mail-main .mail-cont .mail-list,\nhtml[data-mcdev-enabled=\"true\"] .mail-container .mail-main .mail-cont .mail-list .section-title,\nhtml[data-mcdev-enabled=\"true\"] .mail-detail,\nhtml[data-mcdev-enabled=\"true\"] .empty-img-box,\nhtml[data-mcdev-enabled=\"true\"] .empty-information {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-detail,\nhtml[data-mcdev-enabled=\"true\"] .mail-detail {\n  border: 1px solid var(--mcdev-border-subtle) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list .section-title {\n  background-color: var(--mcdev-table-header-bg) !important;\n  color: var(--mcdev-text-secondary) !important;\n  border-bottom: 1px solid var(--mcdev-border-subtle) !important;\n  padding: 0 12px !important;\n  font-size: 13.5px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list li {\n  border-bottom: 1px solid var(--mcdev-border-hairline) !important;\n  border-left: 3px solid transparent !important;\n  border-radius: 0 !important;\n  color: var(--mcdev-text-primary) !important;\n  padding: 10px 12px !important;\n  transition: background-color 0.14s ease, border-color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list li:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list li.on,\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list li.selected {\n  background-color: var(--mcdev-primary-soft) !important;\n  border-left: 3px solid var(--mcdev-primary) !important;\n  border-top: none !important;\n  border-right: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-cont .mail-list li p,\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .detail-sub,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container li p,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .time,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .date,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-time,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .sub-title {\n  color: var(--mcdev-text-muted) !important;\n}\n\n/* 手机端底部抽屉「系统消息」分类页签与列表全面适配四套主题 */\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  padding: 12px 14px 16px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-tab {\n  background: transparent !important;\n  justify-content: flex-start !important;\n  overflow-x: auto !important;\n  padding: 2px 0 8px !important;\n  margin-bottom: 8px !important;\n  scrollbar-width: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-tab::-webkit-scrollbar {\n  display: none !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_container {\n  display: inline-flex !important;\n  flex-wrap: nowrap !important;\n  align-items: center !important;\n  gap: 8px !important;\n  background: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab {\n  min-width: auto !important;\n  width: auto !important;\n  height: 32px !important;\n  padding: 0 12px !important;\n  font-size: 13px !important;\n  white-space: nowrap !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab {\n  border-radius: 999px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab {\n  border-radius: 10px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_container {\n  gap: 0 !important;\n  align-items: flex-end !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab {\n  position: relative !important;\n  height: 34px !important;\n  padding: 0 11px 4px !important;\n  margin-left: -2px !important;\n  border-radius: 0 !important;\n  background-color: #d0d1d4 !important;\n  color: #1e1e1f !important;\n  border: 2px solid #1e1e1f !important;\n  box-shadow: inset 0 -4px 0 #58585a, inset 2px 2px 0 rgba(255, 255, 255, 0.65), inset -2px 0 0 rgba(255, 255, 255, 0.4) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab:first-child {\n  margin-left: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab[aria-selected=\"true\"] {\n  height: 30px !important;\n  margin-top: 4px !important;\n  padding: 0 11px !important;\n  background-color: #3c8527 !important;\n  color: #ffffff !important;\n  box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.2), inset -2px -2px 0 rgba(255, 255, 255, 0.1) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .el-drawer .mail-container .mail-tab .MC_Tabs_tablist_tab[aria-selected=\"true\"]::after {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 50% !important;\n  bottom: 0 !important;\n  transform: translateX(-50%) !important;\n  width: 20px !important;\n  height: 2px !important;\n  background-color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-list,\nhtml[data-mcdev-enabled=\"true\"] .el-drawer .mail-container .mail-list li {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .detail-cont {\n  padding: 16px 20px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .paragraphs {\n  border-top: 1px solid var(--mcdev-border-hairline) !important;\n  color: var(--mcdev-text-primary) !important;\n  line-height: 1.7 !important;\n}\n\n/* 邮件详情右上角「删除」按钮重绘为清晰易点击的危操作按钮 */\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .del,\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .detail-sub.del {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  padding: 3px 10px !important;\n  border-radius: var(--mcdev-radius-sm) !important;\n  border: 1px solid transparent !important;\n  color: var(--mcdev-text-secondary) !important;\n  cursor: pointer !important;\n  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .del:hover,\nhtml[data-mcdev-enabled=\"true\"] .mail-detail .detail-sub.del:hover {\n  background-color: rgba(202, 54, 54, 0.12) !important;\n  border-color: rgba(202, 54, 54, 0.35) !important;\n  color: var(--mcdev-danger-text) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .mail-detail .del:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .mail-detail .detail-sub.del:hover {\n  color: #c83222 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .mail-main .mail-box .mail-header .mail-operate .mark-btn {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .icon_select {\n  border-color: var(--mcdev-border-strong) !important;\n  border-radius: 3px !important;\n  background-color: var(--mcdev-input-bg) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .icon_select {\n  border-radius: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .icon_select i {\n  background-color: var(--mcdev-primary) !important;\n  border-radius: 1px !important;\n}\n\n/* 暗色主题下邮箱详情删除垃圾桶图标统一柔和浅白，避免暗橙发糊 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .mail-detail .del i,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .mail-detail .icon_delete {\n  filter: brightness(0) invert(1) opacity(0.72) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .mail-detail .del:hover i,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"dark\"] .mail-detail .del:hover .icon_delete {\n  filter: brightness(0) saturate(100%) invert(58%) sepia(55%) saturate(1650%) hue-rotate(322deg) brightness(102%) contrast(96%) !important;\n}\n\n/* 修复问题与反馈中心弹窗顶部搜索框在浅色主题下为纯黑条的问题 */\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .MC_SearchBoxB_form-container,\nhtml[data-mcdev-enabled=\"true\"] #issue-search .MC_SearchBoxB_form-container {\n  background-color: var(--mcdev-input-bg) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-input-border) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-input-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .MC_SearchBoxB_input,\nhtml[data-mcdev-enabled=\"true\"] #issue-search .MC_SearchBoxB_input {\n  background-color: transparent !important;\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .MC_SearchBoxB_input::placeholder,\nhtml[data-mcdev-enabled=\"true\"] #issue-search .MC_SearchBoxB_input::placeholder {\n  color: var(--mcdev-placeholder) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .new-up,\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .new-down,\nhtml[data-mcdev-enabled=\"true\"] .newSearch-box .newSearch-result {\n  color: var(--mcdev-text-secondary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] .newSearch-box .MC_SearchBoxB_form-container::before,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #issue-search .MC_SearchBoxB_form-container::before {\n  filter: brightness(0) opacity(0.65) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .issue-center .issues-item-content,\nhtml[data-mcdev-enabled=\"true\"] .thirdContent,\nhtml[data-mcdev-enabled=\"true\"] .agreement-box,\nhtml[data-mcdev-enabled=\"true\"] .agreement-cont {\n  background-color: var(--mcdev-bg-surface-sunken) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-color: var(--mcdev-border-subtle) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .issue-center .activeItem,\nhtml[data-mcdev-enabled=\"true\"] .issue-center .issues-item-content:hover {\n  background-color: var(--mcdev-bg-surface-hover) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .issue-center .el-collapse .el-collapse-item .el-collapse-item__header .collapse-title .issues-title,\nhtml[data-mcdev-enabled=\"true\"] .issue-center .el-collapse .el-collapse-item .el-collapse-item__header .icon-right {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .prompt .prompt-box,\nhtml[data-mcdev-enabled=\"true\"] .modal-wrap .modal-box {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .box-header {\n  background-color: var(--mcdev-bg-header) !important;\n  color: var(--mcdev-header-text) !important;\n  border-bottom: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .box-header,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .box-header {\n  background-color: var(--mcdev-table-header-bg) !important;\n  color: var(--mcdev-text-primary) !important;\n  border-bottom-color: var(--mcdev-border-subtle) !important;\n}\n\n/* --------------------------------------------------------------------------\n   8. 登录页（#/login/）\n   -------------------------------------------------------------------------- */\nhtml[data-mcdev-enabled=\"true\"] .checking,\nhtml[data-mcdev-enabled=\"true\"] .wrap .login {\n  background-color: var(--mcdev-bg-surface) !important;\n  color: var(--mcdev-text-primary) !important;\n  border: var(--mcdev-card-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-lg) !important;\n  box-shadow: var(--mcdev-dialog-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .checking iframe,\nhtml[data-mcdev-enabled=\"true\"] .wrap .login iframe {\n  color-scheme: normal !important;\n  background-color: transparent !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .footer.login-footer {\n  border-top: none !important;\n  color: #e6e8eb !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .footer.login-footer .icp,\nhtml[data-mcdev-enabled=\"true\"] .footer.login-footer .underage {\n  color: #f0f2f5 !important;\n  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);\n}\n\nhtml[data-mcdev-enabled=\"true\"] .checking h2,\nhtml[data-mcdev-enabled=\"true\"] .wrap .login h2 {\n  color: var(--mcdev-text-primary) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .wrap .login .login_oversea .content_oversea .sub_btn .u-loginbtn {\n  background: var(--mcdev-primary) !important;\n  color: var(--mcdev-text-on-primary) !important;\n  border: var(--mcdev-border-width) solid var(--mcdev-border-strong) !important;\n  border-radius: var(--mcdev-radius-md) !important;\n  box-shadow: var(--mcdev-btn-primary-shadow) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .wrap .login .login_oversea .content_oversea .sub_btn .u-loginbtn:hover {\n  background: var(--mcdev-primary-hover) !important;\n  box-shadow: var(--mcdev-btn-primary-hover-shadow) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"] .wrap .login .login_oversea .content_oversea .sub_btn .u-loginbtn::before,\nhtml[data-mcdev-enabled=\"true\"] .wrap .login .login_oversea .content_oversea .sub_btn .u-loginbtn::after {\n  display: none !important;\n}\n\n/* 全局兜底：严格尊重 Vue v-show=\"false\" 等行内隐藏状态，避免任何组件规则强行显形 */\nhtml[data-mcdev-enabled=\"true\"] [style*=\"display: none\"],\nhtml[data-mcdev-enabled=\"true\"] [style*=\"display:none\"] {\n  display: none !important;\n}\n\n\n/* === src/styles/switcher.css === */\n/* ==========================================================================\n   嵌入顶栏的轻量快捷主题切换器（四套主题各自独立视觉风格，简洁无多余文字徽章）\n   ========================================================================== */\n\n#mcdev-oreui-switcher {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  margin-right: 0;\n  font-family: var(--mcdev-font-sans, \"Noto Sans SC\", \"Microsoft YaHei UI\", sans-serif);\n  z-index: 1500;\n}\n\n#mcdev-oreui-switcher.is-hidden {\n  display: none !important;\n}\n\n.mcdev-sw-trigger {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 38px;\n  padding: 0 14px var(--mcdev-btn-bottom-pad, 0px);\n  background: var(--mcdev-secondary-bg, #d0d1d4);\n  color: var(--mcdev-text-on-secondary, #1e1e1f);\n  border: var(--mcdev-border-width, 2px) solid var(--mcdev-secondary-border, #1e1e1f);\n  border-radius: var(--mcdev-radius-md, 0px);\n  box-shadow: var(--mcdev-btn-secondary-shadow, none);\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.1s ease, color 0.14s ease;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-trigger {\n  border-radius: 999px;\n  padding: 0 16px;\n}\n\n.mcdev-sw-trigger:hover {\n  background: var(--mcdev-secondary-hover, #b1b2b5);\n  border-color: var(--mcdev-secondary-border, #1e1e1f);\n  box-shadow: var(--mcdev-btn-secondary-hover-shadow, none);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"minimal\"] .mcdev-sw-trigger:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-family=\"wood\"] .mcdev-sw-trigger:hover {\n  border-color: var(--mcdev-primary);\n  color: var(--mcdev-link);\n}\n\n.mcdev-sw-trigger:active {\n  background: var(--mcdev-secondary-active, #b1b2b5);\n  box-shadow: var(--mcdev-btn-secondary-active-shadow, none);\n  padding-bottom: 0;\n  padding-top: var(--mcdev-btn-press-pad, 0px);\n}\n\n.mcdev-sw-trigger:focus-visible {\n  outline: 2px solid var(--mcdev-focus-ring, #ffffff);\n  outline-offset: 2px;\n}\n\n/* 程序动态生成的迷你界面缩略图（与扩展 Popup 完全同款，等比缩小用于顶栏按钮与下拉选项） */\n#mcdev-oreui-switcher .mcdev-sw-mini {\n  width: 34px !important;\n  height: 22px !important;\n  flex-shrink: 0 !important;\n  display: grid !important;\n  grid-template-columns: 28% 1fr !important;\n  grid-template-rows: 6px 1fr !important;\n  border: 1px solid rgba(120, 128, 140, 0.52) !important;\n  border-radius: 3px !important;\n  overflow: hidden !important;\n  box-sizing: border-box !important;\n  background: transparent !important;\n  padding: 0 !important;\n  margin: 0 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini.is-trigger {\n  width: 24px !important;\n  height: 16px !important;\n  grid-template-columns: 30% 1fr !important;\n  grid-template-rows: 4.5px 1fr !important;\n  border-radius: 3px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] #mcdev-oreui-switcher .mcdev-sw-mini {\n  border-radius: 0 !important;\n  border-color: rgba(30, 30, 31, 0.85) !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini .mp-head {\n  grid-column: 1 / -1 !important;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.24) !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini .mp-side {\n  border-right: 1px solid rgba(0, 0, 0, 0.24) !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini .mp-main {\n  padding: 2px !important;\n  display: flex !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini.is-trigger .mp-main {\n  padding: 1.5px !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini .mp-card {\n  flex: 1 !important;\n  border: 1px solid rgba(128, 128, 128, 0.34) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  padding: 1.5px !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini.is-trigger .mp-card {\n  border-width: 0.75px !important;\n  padding: 1px !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini .mp-btn {\n  width: 7px !important;\n  height: 3.5px !important;\n  border-radius: 1px !important;\n  flex-shrink: 0 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-mini.is-trigger .mp-btn {\n  width: 5px !important;\n  height: 2.5px !important;\n}\n\n.mcdev-sw-caret {\n  font-size: 11px;\n  opacity: 0.78;\n  margin-left: 1px;\n}\n\n.mcdev-sw-privacy-dot {\n  display: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background-color: var(--mcdev-primary, #3c8527);\n  box-shadow: 0 0 0 2px var(--mcdev-primary-soft, rgba(108, 195, 73, 0.25));\n  flex-shrink: 0;\n}\n\n.mcdev-sw-privacy-dot.is-active {\n  display: inline-block;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"amber-cinema\"] .mcdev-sw-privacy-dot.is-active {\n  background-color: #141414;\n  box-shadow: 0 0 0 2px rgba(20, 20, 20, 0.25);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-trigger {\n  background-color: #ffffff;\n  color: #303133;\n  border: 1px solid #dcdfe6;\n  border-radius: 6px;\n  padding: 0 12px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-trigger:hover {\n  background-color: #f5f7fa;\n  border-color: #67c23a;\n  color: #2f8f3c;\n}\n\n/* 弹出切换面板固定使用调色板舒适宽度，展开/收起调色板时绝不跳宽 */\n.mcdev-sw-panel {\n  position: absolute;\n  top: calc(100% + 10px);\n  right: 0;\n  width: 280px;\n  padding: 12px;\n  box-sizing: border-box;\n  background-color: var(--mcdev-bg-surface, #48494a);\n  background-image: var(--mcdev-bg-surface-image, none);\n  color: var(--mcdev-text-primary, #ffffff);\n  border: var(--mcdev-border-width, 2px) solid var(--mcdev-border-strong, #1e1e1f);\n  border-radius: var(--mcdev-radius-lg, 0px);\n  box-shadow: var(--mcdev-dialog-shadow, 0 12px 28px rgba(0, 0, 0, 0.45));\n  z-index: 1600;\n  display: none;\n  text-align: left;\n  line-height: 1.4;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-panel {\n  background-color: #ffffff;\n  color: #303133;\n  border: 1px solid #e4e7ed;\n  border-radius: 10px;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-head {\n  border-bottom-color: #ebeef5;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-title {\n  color: #303133;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-toggle {\n  color: #606266;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-toggle:hover {\n  color: #303133;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-option {\n  background-color: #f5f7fa;\n  color: #303133;\n  border: 1px solid #e4e7ed;\n  border-radius: 8px;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-option:hover {\n  background-color: #edf2f7;\n  border-color: #c0c4cc;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-option.is-active {\n  background-color: #f0f9eb;\n  border-color: #67c23a;\n  color: #2f8f3c;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-swatch {\n  border-color: #c0c4cc;\n  border-radius: 3px;\n}\n\n#mcdev-oreui-switcher.is-open .mcdev-sw-panel {\n  display: block;\n}\n\n.mcdev-sw-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-bottom: 9px;\n  margin-bottom: 10px;\n  border-bottom: 1px solid var(--mcdev-border-hairline, rgba(255, 255, 255, 0.14));\n}\n\n.mcdev-sw-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--mcdev-text-primary);\n}\n\n.mcdev-sw-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--mcdev-text-secondary, #d0d1d4);\n  cursor: pointer;\n  user-select: none;\n}\n\n.mcdev-sw-toggle input {\n  width: 14px;\n  height: 14px;\n  accent-color: var(--mcdev-primary, #3c8527);\n  cursor: pointer;\n}\n\n.mcdev-sw-toggle:hover {\n  color: var(--mcdev-text-primary, #ffffff);\n}\n\n.mcdev-sw-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  max-height: 224px;\n  overflow-y: auto;\n  padding-right: 3px;\n  scrollbar-width: thin;\n}\n\n.mcdev-sw-list::-webkit-scrollbar {\n  width: 5px !important;\n}\n\n.mcdev-sw-list::-webkit-scrollbar-thumb {\n  border-radius: 3px !important;\n}\n\n.mcdev-sw-item {\n  display: flex;\n  flex-direction: column;\n}\n\n.mcdev-sw-option-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n\n.mcdev-sw-option-wrap .mcdev-sw-option {\n  width: 100%;\n  padding-right: 32px !important;\n}\n\n/* 可卸载项右侧留出“展开描述 + 卸载”图标位，全部选项按钮严格等宽齐平 */\n.mcdev-sw-option-wrap:has(.mcdev-sw-remove) .mcdev-sw-option {\n  padding-right: 54px !important;\n}\n\n.mcdev-sw-item.is-desc-open .mcdev-sw-option {\n  border-bottom-left-radius: 3px !important;\n  border-bottom-right-radius: 3px !important;\n}\n\n.mcdev-sw-desc-toggle,\n.mcdev-sw-remove {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 21px;\n  height: 21px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid transparent;\n  border-radius: var(--mcdev-radius-sm, 4px);\n  background: transparent;\n  color: var(--mcdev-text-muted, #9ca3af);\n  line-height: 1;\n  cursor: pointer;\n  opacity: 0.82;\n  z-index: 2;\n  transition: background-color 0.14s ease, color 0.14s ease, opacity 0.14s ease, border-color 0.14s ease, transform 0.16s ease;\n}\n\n.mcdev-sw-desc-toggle {\n  right: 6px;\n  font-size: 13px;\n}\n\n.mcdev-sw-option-wrap:has(.mcdev-sw-remove) .mcdev-sw-desc-toggle {\n  right: 28px;\n}\n\n.mcdev-sw-desc-toggle:hover,\n.mcdev-sw-desc-toggle.is-open {\n  opacity: 1;\n  color: var(--mcdev-link, #4a90e2);\n  background: var(--mcdev-primary-soft, rgba(74, 144, 226, 0.16));\n}\n\n.mcdev-sw-desc-toggle.is-open {\n  transform: translateY(-50%) rotate(180deg);\n}\n\n.mcdev-sw-remove {\n  right: 6px;\n  font-size: 14px;\n}\n\n/* 深底激活项上的下拉按钮保持高对比度可读（含展开态防浅底白字糊块） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"spring-festival\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"industrial-slate\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle {\n  color: rgba(255, 255, 255, 0.9) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"spring-festival\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"spring-festival\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"industrial-slate\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"industrial-slate\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open {\n  background-color: rgba(0, 0, 0, 0.24) !important;\n  color: #ffffff !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"yolk-cookie\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"amber-cinema\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle {\n  color: rgba(0, 0, 0, 0.72) !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"yolk-cookie\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"yolk-cookie\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"amber-cinema\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"amber-cinema\"] .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle.is-open {\n  background-color: rgba(0, 0, 0, 0.14) !important;\n  color: #141414 !important;\n}\n\n/* 默认收起的顶栏面板主题描述下拉框（强制恢复正常换行，防止继承顶栏 nowrap 裁字） */\n.mcdev-sw-desc-panel {\n  display: none;\n  margin-top: -1px;\n  padding: 8px 10px;\n  background-color: var(--mcdev-bg-surface-alt, rgba(255, 255, 255, 0.06));\n  border: 1px solid var(--mcdev-border-subtle, rgba(255, 255, 255, 0.14));\n  border-top: none;\n  border-radius: 0 0 var(--mcdev-radius-sm, 6px) var(--mcdev-radius-sm, 6px);\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--mcdev-text-secondary, #d0d1d4);\n  white-space: normal !important;\n  word-break: break-word !important;\n  overflow-wrap: anywhere !important;\n  text-align: left !important;\n  box-sizing: border-box !important;\n}\n\n.mcdev-sw-desc-panel * {\n  white-space: normal !important;\n  word-break: break-word !important;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-desc-panel {\n  background-color: #fafafa;\n  border-color: #e4e7ed;\n  color: #606266;\n}\n\n.mcdev-sw-item.is-desc-open .mcdev-sw-desc-panel {\n  display: block;\n}\n\n.mcdev-sw-desc-meta {\n  margin-top: 4px;\n  font-size: 10.5px;\n  color: var(--mcdev-text-muted, #909399);\n}\n\n.mcdev-sw-remove:hover {\n  opacity: 1;\n  color: var(--mcdev-danger-text, #dc2626);\n  background: rgba(220, 38, 38, 0.14);\n  border-color: rgba(220, 38, 38, 0.32);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active + .mcdev-sw-remove {\n  color: rgba(255, 250, 242, 0.85);\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active + .mcdev-sw-remove:hover {\n  color: #ffffff;\n  background: rgba(0, 0, 0, 0.22);\n}\n\n.mcdev-sw-option {\n  position: relative;\n  width: 100%;\n  height: 40px;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 0 12px;\n  background-color: var(--mcdev-bg-surface-sunken, #313233);\n  color: var(--mcdev-text-primary, #ffffff);\n  border: 1px solid var(--mcdev-border-subtle, #2a2b2c);\n  border-radius: var(--mcdev-radius-sm, 0px);\n  font-size: 13.5px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n  transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease;\n}\n\n/* 选中项右侧极简纯图形勾选折线（零多余文字） */\n.mcdev-sw-option.is-active::after {\n  content: \"\";\n  width: 9px;\n  height: 5px;\n  border-left: 2px solid currentColor;\n  border-bottom: 2px solid currentColor;\n  transform: rotate(-45deg) translateY(-1px);\n  flex-shrink: 0;\n  margin-right: 2px;\n}\n\n.mcdev-sw-option:hover {\n  background-color: var(--mcdev-bg-surface-hover, #58585a);\n  border-color: var(--mcdev-primary, #3c8527);\n}\n\n.mcdev-sw-option-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.mcdev-sw-swatch {\n  width: 22px;\n  height: 13px;\n  display: inline-flex;\n  border: 1px solid var(--mcdev-border-strong, #1e1e1f);\n  border-radius: 2px;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n\n.mcdev-sw-swatch span {\n  flex: 1;\n  height: 100%;\n}\n\n/* [主题面板 1] OreUI：硬朗直角 + 翡翠绿内嵌底影选中块 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-option {\n  border: 2px solid #1e1e1f;\n  border-radius: 0;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-option.is-active {\n  background-color: #3c8527;\n  color: #ffffff;\n  border-color: #1e1e1f;\n  box-shadow: inset 0 -3px 0 #1d4d13, inset 1px 1px 0 rgba(255, 255, 255, 0.22);\n}\n\n/* [主题面板 2] 简白：大圆角悬浮白面板 + 无竖条柔和浅绿胶囊选中 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-panel {\n  border-radius: 16px;\n  border: 1px solid #d5dfec;\n  background-color: #ffffff;\n  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14), 0 4px 12px rgba(15, 23, 42, 0.06);\n  padding: 13px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-option {\n  background-color: #f6f8fc;\n  border: 1px solid #e3eaf4;\n  border-radius: 11px;\n  padding: 9px 12px;\n  color: #1e293b;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-option:hover {\n  background-color: #edf2f9;\n  border-color: #b7c8dd;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-option.is-active {\n  background-color: var(--mcdev-primary-soft);\n  border-color: var(--mcdev-primary);\n  color: var(--mcdev-nav-item-active-text);\n  box-shadow: 0 2px 8px var(--mcdev-accent-shadow, rgba(74, 144, 226, 0.14));\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .mcdev-sw-swatch {\n  border-radius: 4px;\n  border-color: #c2cedf;\n}\n\n/* [主题面板 3] 暗黑：VS Code 炭黑菜单面板 + 左侧 3px 蓝线选中 */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mcdev-sw-panel {\n  background-color: #252526;\n  border: 1px solid #454545;\n  border-radius: 5px;\n  padding: 10px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mcdev-sw-option {\n  background-color: #2c2c2d;\n  border: 1px solid transparent;\n  border-radius: 3px;\n  color: #d4d4d4;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mcdev-sw-option:hover {\n  background-color: #343739;\n  color: #ffffff;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"cool-dark\"] .mcdev-sw-option.is-active {\n  background-color: #37373d;\n  border-color: #454545;\n  color: #ffffff;\n  box-shadow: inset 3px 0 0 0 var(--mcdev-nav-indicator);\n}\n\n/* [主题面板 4] 木纹：干净暖奶白浮窗 + 圆润扁平纯色选项（无按钮木纹、无微拟态） */\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-panel {\n  background-color: #fffdf9;\n  border: 1.5px solid #dcc8ac;\n  border-radius: 16px;\n  box-shadow: 0 16px 36px rgba(72, 48, 24, 0.14);\n  padding: 13px;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option {\n  background-color: #f4eadb;\n  background-image: none;\n  border: 1px solid #e0ceB5;\n  border-radius: 11px;\n  color: #3d2a1b;\n  box-shadow: none;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option:hover {\n  background-color: #ecdec9;\n  border-color: #bfa17a;\n  box-shadow: none;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-option.is-active {\n  background-color: #945d32;\n  background-image: none;\n  border-color: transparent;\n  color: #fffaf2;\n  box-shadow: none;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"warm-wood\"] .mcdev-sw-swatch {\n  border-radius: 4px;\n  border-color: #ccb494;\n}\n\n/* 简约浅白 / 极客暗黑 专属自定义主题色条 */\n.mcdev-sw-accent {\n  display: none;\n  margin-top: 10px;\n  padding-top: 10px;\n  border-top: 1px solid var(--mcdev-border-hairline, rgba(255, 255, 255, 0.12));\n}\n\n.mcdev-sw-accent.is-visible {\n  display: block;\n}\n\n.mcdev-sw-accent-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 8px;\n}\n\n.mcdev-sw-accent-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--mcdev-text-secondary);\n}\n\n.mcdev-sw-accent-reset {\n  border: none;\n  background: transparent;\n  color: var(--mcdev-link);\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 1px 4px;\n  border-radius: 4px;\n}\n\n.mcdev-sw-accent-reset:hover {\n  background: var(--mcdev-primary-soft);\n}\n\n.mcdev-sw-accent-reset.is-default {\n  opacity: 0.4;\n  pointer-events: none;\n}\n\n.mcdev-sw-accent-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n\n.mcdev-sw-color-picker {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  height: 30px;\n  padding: 0 9px;\n  border-radius: var(--mcdev-radius-sm, 5px);\n  background-color: var(--mcdev-bg-surface-alt, rgba(255, 255, 255, 0.06));\n  border: 1px solid var(--mcdev-border-subtle);\n  color: var(--mcdev-text-primary);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: border-color 0.14s ease, background-color 0.14s ease;\n}\n\n.mcdev-sw-color-picker:hover,\n.mcdev-sw-color-picker.is-open {\n  border-color: var(--mcdev-primary);\n  background-color: var(--mcdev-bg-surface-hover);\n}\n\n.mcdev-sw-color-picker-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.mcdev-sw-color-swatch {\n  width: 16px;\n  height: 16px;\n  border-radius: 4px;\n  border: 1px solid rgba(0, 0, 0, 0.25);\n  flex-shrink: 0;\n}\n\n.mcdev-sw-color-hex {\n  font-family: \"Consolas\", \"SFMono-Regular\", ui-monospace, monospace;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--mcdev-text-primary);\n}\n\n.mcdev-sw-color-caret {\n  font-size: 11px;\n  color: var(--mcdev-text-muted);\n}\n\n.mcdev-sw-picker-slot {\n  display: none;\n  margin-top: 8px;\n}\n\n.mcdev-sw-picker-slot.is-open {\n  display: block;\n}\n\n/* 顶栏与手机端内置 HSV+RGB 专业调色板（全框架圆角矩形，彻底替代原生 input[type=color]） */\n#mcdev-oreui-switcher .mcdev-cp {\n  display: grid !important;\n  grid-template-columns: minmax(0, 1fr) 15px 15px 56px !important;\n  gap: 6px !important;\n  padding: 7px !important;\n  background-color: #2f2f31 !important;\n  border: 1.5px solid #18181a !important;\n  border-radius: 10px !important;\n  user-select: none !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp {\n  background-color: #eef2f7 !important;\n  border-color: #cbd5e1 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-sv {\n  position: relative !important;\n  height: 128px !important;\n  border: 1.5px solid #141416 !important;\n  border-radius: 7px !important;\n  overflow: hidden !important;\n  cursor: crosshair !important;\n  touch-action: none !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-sv {\n  border-color: #94a3b8 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-sv-white,\n#mcdev-oreui-switcher .mcdev-cp-sv-black {\n  position: absolute !important;\n  inset: 0 !important;\n  pointer-events: none !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-sv-white {\n  background: linear-gradient(to right, #ffffff 0%, rgba(255, 255, 255, 0) 100%) !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-sv-black {\n  background: linear-gradient(to top, #000000 0%, rgba(0, 0, 0, 0) 100%) !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-sv-cursor {\n  position: absolute !important;\n  width: 11px !important;\n  height: 11px !important;\n  border: 2.5px solid #ffffff !important;\n  border-radius: 3px !important;\n  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.72), inset 0 0 0 1px rgba(0, 0, 0, 0.45) !important;\n  transform: translate(-50%, -50%) !important;\n  pointer-events: none !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-hue,\n#mcdev-oreui-switcher .mcdev-cp-val {\n  position: relative !important;\n  height: 128px !important;\n  border: 1.5px solid #141416 !important;\n  border-radius: 6px !important;\n  overflow: hidden !important;\n  cursor: ns-resize !important;\n  touch-action: none !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-hue,\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-val {\n  border-color: #94a3b8 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-hue {\n  background: linear-gradient(\n    to bottom,\n    #ff0000 0%,\n    #ff00ff 16.67%,\n    #0000ff 33.33%,\n    #00ffff 50%,\n    #00ff00 66.67%,\n    #ffff00 83.33%,\n    #ff0000 100%\n  ) !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-bar-thumb {\n  position: absolute !important;\n  left: 0 !important;\n  right: 0 !important;\n  height: 4px !important;\n  background: #ffffff !important;\n  border-radius: 999px !important;\n  border-top: 1px solid rgba(0, 0, 0, 0.55) !important;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.55) !important;\n  transform: translateY(-50%) !important;\n  pointer-events: none !important;\n  box-sizing: border-box !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-side {\n  display: grid !important;\n  grid-template-rows: 1.25fr repeat(4, 1fr) !important;\n  gap: 4px !important;\n  height: 128px !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-preview {\n  border: 1.5px solid #141416 !important;\n  border-radius: 6px !important;\n  padding: 2px !important;\n  background: #1d1d1f !important;\n  display: flex !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-preview {\n  border-color: #94a3b8 !important;\n  background: #ffffff !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-preview-fill {\n  flex: 1 !important;\n  border-radius: 4px !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-field {\n  position: relative !important;\n  display: flex !important;\n  align-items: center !important;\n  background: #232325 !important;\n  border: 1.5px solid #141416 !important;\n  border-radius: 6px !important;\n  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.28) !important;\n  padding: 0 4px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-field {\n  background: #ffffff !important;\n  border-color: #cbd5e1 !important;\n  box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.08) !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-num {\n  width: 100% !important;\n  min-width: 0 !important;\n  height: 100% !important;\n  border: none !important;\n  outline: none !important;\n  background: transparent !important;\n  color: #f4f4f5 !important;\n  font-family: \"Consolas\", \"SFMono-Regular\", ui-monospace, monospace !important;\n  font-size: 11.5px !important;\n  font-weight: 600 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  line-height: 1 !important;\n  appearance: textfield !important;\n  -moz-appearance: textfield !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-num {\n  color: #0f172a !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-num::-webkit-outer-spin-button,\n#mcdev-oreui-switcher .mcdev-cp-num::-webkit-inner-spin-button {\n  -webkit-appearance: none !important;\n  margin: 0 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-cp-tag {\n  font-family: \"Consolas\", ui-monospace, monospace !important;\n  font-size: 9px !important;\n  font-weight: 700 !important;\n  color: rgba(255, 255, 255, 0.34) !important;\n  margin-left: 2px !important;\n  pointer-events: none !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-scheme=\"light\"] #mcdev-oreui-switcher .mcdev-cp-tag {\n  color: #94a3b8 !important;\n}\n\n/* 顶栏面板隐私防护分区（3 个独立纯色遮盖开关，原皮与全部皮肤均清晰可用） */\n.mcdev-sw-privacy {\n  margin-top: 10px;\n  padding-top: 10px;\n  border-top: 1px solid var(--mcdev-border-hairline, rgba(255, 255, 255, 0.12));\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-privacy {\n  border-top-color: #ebeef5;\n}\n\n.mcdev-sw-privacy-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 7px;\n}\n\n.mcdev-sw-privacy-title {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--mcdev-text-secondary, #d0d1d4);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-privacy-title {\n  color: #606266;\n}\n\n.mcdev-sw-privacy-all {\n  border: none;\n  background: transparent;\n  color: var(--mcdev-link, #86d562);\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 1px 5px;\n  border-radius: 4px;\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n\n.mcdev-sw-privacy-all:hover {\n  background: var(--mcdev-primary-soft, rgba(108, 195, 73, 0.16));\n}\n\n.mcdev-sw-privacy-all.is-active {\n  color: var(--mcdev-danger-text, #f87171);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-privacy-all {\n  color: #3b8a20;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-privacy-all.is-active {\n  color: #dc2626;\n}\n\n.mcdev-sw-privacy-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-privacy-row {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 8px !important;\n  font-size: 12.5px !important;\n  line-height: 1.35 !important;\n  color: var(--mcdev-text-primary, #ffffff) !important;\n  cursor: pointer !important;\n  user-select: none !important;\n  margin: 0 !important;\n}\n\nhtml[data-mcdev-enabled=\"false\"] #mcdev-oreui-switcher .mcdev-sw-privacy-row,\nhtml[data-mcdev-enabled=\"false\"] #mcdev-oreui-switcher .mcdev-sw-privacy-label {\n  color: #303133 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-privacy-label {\n  color: var(--mcdev-text-primary, #ffffff) !important;\n  font-weight: 500 !important;\n}\n\n#mcdev-oreui-switcher .mcdev-sw-privacy-row:hover .mcdev-sw-privacy-label {\n  color: var(--mcdev-link, #86d562) !important;\n}\n\nhtml[data-mcdev-enabled=\"false\"] #mcdev-oreui-switcher .mcdev-sw-privacy-row:hover .mcdev-sw-privacy-label {\n  color: #2f8f3c !important;\n}\n\n.mcdev-sw-mini-switch {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n\n.mcdev-sw-privacy-input {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.mcdev-sw-mini-track {\n  position: relative;\n  width: 32px;\n  height: 17px;\n  background-color: var(--mcdev-switch-off-bg, #58585a);\n  border: 1.5px solid var(--mcdev-border-strong, #1e1e1f);\n  border-radius: var(--mcdev-radius-lg, 9px);\n  transition: background-color 0.16s ease, border-color 0.16s ease;\n  box-sizing: border-box;\n}\n\n.mcdev-sw-mini-thumb {\n  position: absolute;\n  top: 1px;\n  left: 1px;\n  width: 12px;\n  height: 12px;\n  background-color: #e6e8eb;\n  border: 1px solid #1e1e1f;\n  border-radius: var(--mcdev-radius-sm, 2px);\n  transition: transform 0.16s ease;\n  box-sizing: border-box;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-mini-track,\nhtml[data-mcdev-family=\"minimal\"] .mcdev-sw-mini-track,\nhtml[data-mcdev-family=\"wood\"] .mcdev-sw-mini-track,\nhtml[data-mcdev-family=\"custom\"] .mcdev-sw-mini-track {\n  border-radius: 999px;\n  border-color: var(--mcdev-border-subtle, #cbd5e1);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-mini-track {\n  background-color: #c9d1dc;\n  border-color: #b7c2d0;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-mini-thumb,\nhtml[data-mcdev-family=\"minimal\"] .mcdev-sw-mini-thumb,\nhtml[data-mcdev-family=\"wood\"] .mcdev-sw-mini-thumb,\nhtml[data-mcdev-family=\"custom\"] .mcdev-sw-mini-thumb {\n  border-radius: 50%;\n  border-color: transparent;\n  background-color: #ffffff;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n\n.mcdev-sw-privacy-input:checked + .mcdev-sw-mini-track {\n  background-color: var(--mcdev-primary, #3c8527);\n  border-color: var(--mcdev-primary, #3c8527);\n}\n\nhtml[data-mcdev-enabled=\"false\"] .mcdev-sw-privacy-input:checked + .mcdev-sw-mini-track {\n  background-color: #52a832;\n  border-color: #52a832;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"oreui\"] .mcdev-sw-privacy-input:checked + .mcdev-sw-mini-track {\n  border-color: #1e1e1f;\n}\n\n.mcdev-sw-privacy-input:checked + .mcdev-sw-mini-track .mcdev-sw-mini-thumb {\n  transform: translateX(15px);\n}\n\n/* 顶栏面板底部主题包导入 / 恢复条 */\n.mcdev-sw-pack-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 10px;\n  padding-top: 9px;\n  border-top: 1px solid var(--mcdev-border-hairline, rgba(255, 255, 255, 0.12));\n}\n\n.mcdev-sw-import,\n.mcdev-sw-restore {\n  border: 1px solid var(--mcdev-border-subtle, rgba(255, 255, 255, 0.18));\n  background: transparent;\n  color: var(--mcdev-link, #86d562);\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 8px;\n  border-radius: var(--mcdev-radius-sm, 4px);\n  cursor: pointer;\n  line-height: 1.3;\n  transition: background-color 0.14s ease, border-color 0.14s ease;\n}\n\n.mcdev-sw-import {\n  flex: 1;\n  text-align: center;\n}\n\n.mcdev-sw-import:hover,\n.mcdev-sw-restore:hover {\n  background: var(--mcdev-primary-soft, rgba(108, 195, 73, 0.16));\n  border-color: var(--mcdev-primary, #3c8527);\n}\n\n.mcdev-sw-restore {\n  display: none;\n  flex-shrink: 0;\n}\n\n.mcdev-sw-restore.is-visible {\n  display: inline-flex;\n}\n\n.mcdev-sw-file-input {\n  display: none !important;\n}\n\n.mcdev-sw-notice {\n  display: none;\n  margin-top: 7px;\n  padding: 5px 8px;\n  font-size: 11.5px;\n  line-height: 1.35;\n  border-radius: var(--mcdev-radius-sm, 4px);\n  background: var(--mcdev-primary-soft, rgba(108, 195, 73, 0.16));\n  color: var(--mcdev-link, #86d562);\n}\n\n.mcdev-sw-notice.is-visible {\n  display: block;\n}\n\n.mcdev-sw-notice.is-error {\n  background: rgba(220, 38, 38, 0.14);\n  color: var(--mcdev-danger-text, #f87171);\n}\n\n/* 顶栏面板内置卸载二次确认卡片（桌面与手机触屏统一适配） */\n.mcdev-sw-confirm {\n  display: none;\n  margin-top: 9px;\n  padding: 10px;\n  border-radius: var(--mcdev-radius-sm, 6px);\n  background-color: var(--mcdev-bg-surface-alt, rgba(255, 255, 255, 0.06));\n  border: 1px solid var(--mcdev-border-strong, rgba(255, 255, 255, 0.2));\n}\n\n.mcdev-sw-confirm.is-open {\n  display: block;\n}\n\n.mcdev-sw-confirm-text {\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--mcdev-text-primary, #f0f0f0);\n  margin-bottom: 8px;\n}\n\n.mcdev-sw-confirm-sub {\n  display: block;\n  margin-top: 2px;\n  font-size: 11px;\n  color: var(--mcdev-text-muted, #9ca3af);\n}\n\n.mcdev-sw-confirm-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.mcdev-sw-confirm-cancel,\n.mcdev-sw-confirm-ok {\n  flex: 1;\n  height: 29px;\n  padding: 0 8px;\n  border-radius: var(--mcdev-radius-sm, 4px);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.14s ease, border-color 0.14s ease;\n}\n\n.mcdev-sw-confirm-cancel {\n  background-color: var(--mcdev-secondary-bg, #3a3a3c);\n  color: var(--mcdev-text-on-secondary, var(--mcdev-text-primary, #e5e7eb));\n  border: 1px solid var(--mcdev-secondary-border, var(--mcdev-border-subtle, #52525b));\n}\n\n.mcdev-sw-confirm-cancel:hover {\n  background-color: var(--mcdev-secondary-hover, #4b4b4e);\n}\n\n.mcdev-sw-confirm-ok {\n  background-color: var(--mcdev-danger, #c62828);\n  color: #ffffff;\n  border: 1px solid transparent;\n}\n\n.mcdev-sw-confirm-ok:hover {\n  background-color: var(--mcdev-danger-hover, #a61c1c);\n}\n\n/* 手机端顶栏切换器紧凑尺寸与防溢屏面板 */\n.app-wrapper.mobile #mcdev-oreui-switcher {\n  margin-right: 8px !important;\n}\n\n.app-wrapper.mobile #mcdev-oreui-switcher .mcdev-sw-trigger {\n  height: 30px !important;\n  padding: 0 7px var(--mcdev-btn-bottom-pad, 0px) !important;\n  font-size: 11.5px !important;\n  gap: 4px !important;\n}\n\nhtml[data-mcdev-enabled=\"true\"][data-mcdev-theme=\"snow\"] .app-wrapper.mobile #mcdev-oreui-switcher .mcdev-sw-trigger {\n  padding: 0 8px !important;\n}\n\nhtml[data-mcdev-enabled=\"false\"] .app-wrapper.mobile #mcdev-oreui-switcher .mcdev-sw-trigger {\n  height: 30px !important;\n  padding: 0 8px !important;\n  font-size: 11.5px !important;\n}\n\n.app-wrapper.mobile #mcdev-oreui-switcher .mcdev-sw-mini.is-trigger {\n  width: 20px !important;\n  height: 14px !important;\n  grid-template-rows: 4px 1fr !important;\n}\n\n.app-wrapper.mobile #mcdev-oreui-switcher .mcdev-sw-panel {\n  width: min(292px, calc(100vw - 24px)) !important;\n  right: -64px !important;\n  max-width: calc(100vw - 24px) !important;\n}\n\n\n/* === src/styles/privacy.css === */\n/* ==========================================================================\n   隐私防护：不可逆纯色块遮盖样式（背景色 + 提亮 5%，全主题与原皮均独立生效）\n   说明：严禁使用模糊或半透明打码，统一采用实心纯色层 + 文本/子像素隐形双保险，\n   防止任何去模糊/AI 还原算法破解，同时使用规范化色块尺寸避免长度侧信道泄露。\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. 通用纯色遮罩工具类（由 src/shared/privacy.js 动态标记并注入实时背景提亮色）\n   -------------------------------------------------------------------------- */\n.mcdev-pmask-block,\n.mcdev-pmask-cell,\n.mcdev-pmask-inline {\n  position: relative !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n.mcdev-pmask-block *,\n.mcdev-pmask-block *::before,\n.mcdev-pmask-block *::after,\n.mcdev-pmask-cell *,\n.mcdev-pmask-cell *::before,\n.mcdev-pmask-cell *::after,\n.mcdev-pmask-inline *,\n.mcdev-pmask-inline *::before,\n.mcdev-pmask-inline *::after {\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n}\n\n.mcdev-pmask-block img,\n.mcdev-pmask-block svg,\n.mcdev-pmask-block canvas,\n.mcdev-pmask-block i,\n.mcdev-pmask-cell img,\n.mcdev-pmask-cell svg,\n.mcdev-pmask-cell canvas,\n.mcdev-pmask-cell i,\n.mcdev-pmask-inline img,\n.mcdev-pmask-inline svg,\n.mcdev-pmask-inline canvas,\n.mcdev-pmask-inline i {\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n\n.mcdev-pmask-block::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n.mcdev-pmask-cell::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 3px 10px !important;\n  min-height: 18px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n.mcdev-pmask-inline {\n  display: inline-block !important;\n  width: 136px !important;\n  max-width: 100% !important;\n  min-height: 1.15em !important;\n  overflow: hidden !important;\n  white-space: nowrap !important;\n  vertical-align: middle !important;\n}\n\n.mcdev-pmask-inline::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 1px 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* 账号管理/详情行右侧值列：保留「修改 / 换绑 / 退回保证金」等操作按钮，纯色块定宽遮盖资料值（零破坏 Vue TextNode） */\n.mcdev-pmask-col-value {\n  font-size: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n.mcdev-pmask-col-value::before {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 148px !important;\n  max-width: 72% !important;\n  height: 18px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\n.mcdev-pmask-col-value > .modify,\n.mcdev-pmask-col-value > .qqmodify,\n.mcdev-pmask-col-value > .remainDay_text,\n.mcdev-pmask-col-value > .remainDay_text_green,\n.mcdev-pmask-col-value > .remainDay_text_grey,\n.mcdev-pmask-col-value > .MC_Theme_Vanilla,\n.mcdev-pmask-col-value > button,\n.mcdev-pmask-col-value > .el-button {\n  font-size: 14px !important;\n  vertical-align: middle !important;\n  -webkit-text-fill-color: currentColor !important;\n  user-select: auto !important;\n  -webkit-user-select: auto !important;\n}\n\n.mcdev-pmask-col-value > .modify,\n.mcdev-pmask-col-value > .qqmodify,\n.mcdev-pmask-col-value > .remainDay_text_green {\n  color: var(--mcdev-link, #87b738) !important;\n}\n\n.mcdev-pmask-col-value > .remainDay_text,\n.mcdev-pmask-col-value > .remainDay_text_grey {\n  color: var(--mcdev-text-muted, #a8a8a8) !important;\n}\n\n/* 输入框 / 文本域 / 下拉框实心色块覆盖（仅在有值时动态附加，保留空表单占位提示） */\n.mcdev-pmask-input {\n  position: relative !important;\n}\n\n.mcdev-pmask-input input,\n.mcdev-pmask-input textarea {\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  caret-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n.mcdev-pmask-input::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 5px 10px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* 证件照 / 银行卡照等敏感媒体实心遮盖 */\n.mcdev-pmask-media {\n  position: relative !important;\n  overflow: hidden !important;\n}\n\n.mcdev-pmask-media img,\n.mcdev-pmask-media canvas,\n.mcdev-pmask-media svg {\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n\n.mcdev-pmask-media::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* 单行「键：值」段落（如结算详情弹窗、单作品总收益）：保留清晰键名前缀，实心色块定宽遮盖数值 */\n.mcdev-pmask-kv {\n  font-size: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n.mcdev-pmask-kv * {\n  display: none !important;\n}\n\n.mcdev-pmask-kv::before {\n  content: attr(data-mcdev-mask-label) !important;\n  font-size: 14px !important;\n  line-height: 1.6 !important;\n  color: var(--mcdev-text-primary, #ffffff) !important;\n  -webkit-text-fill-color: currentColor !important;\n  vertical-align: middle !important;\n  margin-right: 6px !important;\n}\n\n.mcdev-pmask-kv::after {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 136px !important;\n  max-width: 55% !important;\n  height: 17px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\n/* 带固定后缀的标题（如「{组件名} 收益统计」）：色块遮盖左侧组件名并保留清晰后缀 */\n.mcdev-pmask-suffix {\n  font-size: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n.mcdev-pmask-suffix::before {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 144px !important;\n  max-width: 52% !important;\n  height: 22px !important;\n  vertical-align: middle !important;\n  margin-right: 8px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\n.mcdev-pmask-suffix::after {\n  content: attr(data-mcdev-mask-suffix) !important;\n  font-size: 20px !important;\n  font-weight: 700 !important;\n  color: var(--mcdev-text-primary, #ffffff) !important;\n  -webkit-text-fill-color: currentColor !important;\n  vertical-align: middle !important;\n}\n\n/* --------------------------------------------------------------------------\n   2. 首帧 0ms 防闪烁静态规则（在 document_start 即时遮盖，杜绝加载瞬间泄密）\n   -------------------------------------------------------------------------- */\n\n/* [开关 1] 隐藏收益数据：首页收益与下载统一替换为固定字符 \"***\"（原文本归零隐藏，彻底杜绝从长度判断位数），数据分析图表与保证金使用定宽纯色块 */\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item .datas-number,\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item > p.color3 {\n  position: relative !important;\n  font-size: 0 !important;\n  line-height: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item .datas-number {\n  gap: 0 !important;\n  min-height: 28px !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item > p.color3 {\n  min-height: 18px !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item .datas-number .icon {\n  display: none !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item .datas-number::after {\n  content: \"***\" !important;\n  position: static !important;\n  display: inline-block !important;\n  font-size: 24px !important;\n  line-height: 1.2 !important;\n  font-weight: 700 !important;\n  letter-spacing: 0.14em !important;\n  color: var(--mcdev-text-primary, #ffffff) !important;\n  -webkit-text-fill-color: currentColor !important;\n  background-color: transparent !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .datas .datas-content .data-item > p.color3::after {\n  content: \"***\" !important;\n  position: static !important;\n  display: inline-block !important;\n  font-size: 13px !important;\n  line-height: 1.4 !important;\n  letter-spacing: 0.14em !important;\n  color: var(--mcdev-text-muted, hsla(0, 0%, 100%, 0.6)) !important;\n  -webkit-text-fill-color: currentColor !important;\n  background-color: transparent !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .echarts,\nhtml[data-mcdev-privacy-income=\"true\"] .Edit [_echarts_instance_],\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .pieEchart {\n  position: relative !important;\n  overflow: hidden !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .echarts canvas,\nhtml[data-mcdev-privacy-income=\"true\"] .Edit [_echarts_instance_] canvas,\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .pieEchart canvas {\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .echarts::after,\nhtml[data-mcdev-privacy-income=\"true\"] .Edit [_echarts_instance_]::after,\nhtml[data-mcdev-privacy-income=\"true\"] .Edit .pieEchart::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-sunken, #242321)) !important;\n  border-radius: var(--mcdev-radius-md, 6px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .box-deposit .depositAmount .money {\n  font-size: 0 !important;\n  line-height: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .box-deposit .depositAmount .money::after {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 96px !important;\n  height: 18px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\n/* 收益详情弹窗（IncomesDetail）上半区各项收益/税费/分成金额（严格定宽纯色块，防位数泄露） */\nhtml[data-mcdev-privacy-income=\"true\"] .top-wrapper .top-item > span:not(.top-item-label),\nhtml[data-mcdev-privacy-sensitive=\"true\"] .top-wrapper .top-total .top-item > span:not(.top-item-label) {\n  font-size: 0 !important;\n  line-height: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .top-wrapper .top-item > span:not(.top-item-label)::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .top-wrapper .top-total .top-item > span:not(.top-item-label)::after {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 96px !important;\n  height: 18px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-sunken, #242321)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\nhtml[data-mcdev-privacy-income=\"true\"] .top-wrapper .top-item > span.top-item-value_highlight::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .top-wrapper .top-total .top-item > span.top-item-value_highlight::after {\n  width: 112px !important;\n  height: 24px !important;\n}\n\n/* [开关 2] 隐藏组件信息：全站通用 NameColumn (.nameWrapper) 与数据分析对比作品标签 */\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .common-text-limit-1,\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .bottom,\nhtml[data-mcdev-privacy-component=\"true\"] .Edit .compare .itemDataTrace .compare-content .common-text-limit-1,\nhtml[data-mcdev-privacy-component=\"true\"] .picked .item-list .item .compare-content .common-text-limit-1 {\n  position: relative !important;\n  display: inline-block !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .common-text-limit-1 {\n  width: 138px !important;\n  max-width: 100% !important;\n  min-height: 18px !important;\n}\n\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .bottom {\n  display: block !important;\n  width: 152px !important;\n  max-width: 100% !important;\n  min-height: 16px !important;\n  margin-top: 3px !important;\n}\n\nhtml[data-mcdev-privacy-component=\"true\"] .Edit .compare .itemDataTrace .compare-content .common-text-limit-1,\nhtml[data-mcdev-privacy-component=\"true\"] .picked .item-list .item .compare-content .common-text-limit-1 {\n  min-width: 96px !important;\n  min-height: 16px !important;\n}\n\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .common-text-limit-1::after,\nhtml[data-mcdev-privacy-component=\"true\"] .nameWrapper .bottom::after,\nhtml[data-mcdev-privacy-component=\"true\"] .Edit .compare .itemDataTrace .compare-content .common-text-limit-1::after,\nhtml[data-mcdev-privacy-component=\"true\"] .picked .item-list .item .compare-content .common-text-limit-1::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 1px 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* [开关 3] 隐藏敏感资料：顶栏头像与昵称/邀请码、账号头像/简介框/收益金额/绑定邮箱、基础等级、月度能力贡献、收益详情敏感资料 */\nhtml[data-mcdev-privacy-sensitive=\"true\"] .navbar .right-menu .menu-item img.img-border,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .el-dropdown-menu.user-dropdown .dropdown-item img.img-border,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent img.developerHeadImg,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .el-dialog img.developerHeadImg,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-pic img.contribute-img,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .members .el-table img {\n  content: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E\") !important;\n  object-fit: none !important;\n  object-position: -99999px -99999px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .navbar .right-menu .menu-item img.img-border {\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-header, #33312f)) !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-pic img.contribute-img {\n  border-radius: var(--mcdev-radius-md, 6px) !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .navbar .right-menu .menu-item:has(.img-border) > div > div,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .el-dropdown-menu.user-dropdown .title-text > p:first-child,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .private-email-item > span:first-child,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .el-table .table-text.my-text,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .el-table .table-text.my-rank,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .level_tab_btn > div > p.text {\n  position: relative !important;\n  display: inline-block !important;\n  min-width: 84px !important;\n  min-height: 16px !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\n/* 收益详情弹窗下半区（供应商姓名/银行/卡号）定宽纯色块，避免从长度反推姓名或卡号位数 */\nhtml[data-mcdev-privacy-sensitive=\"true\"] .bottom-wrapper .bottom-item > span:not(.bottom-item-label) {\n  font-size: 0 !important;\n  line-height: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .bottom-wrapper .bottom-item > span:not(.bottom-item-label)::after {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 136px !important;\n  height: 16px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .level_tab_btn > div > p.text {\n  min-width: 64px !important;\n  min-height: 14px !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .navbar .right-menu .menu-item:has(.img-border) > div > div i,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .el-table .table-text.my-text img {\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .navbar .right-menu .menu-item:has(.img-border) > div > div::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 1px 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-header, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .el-dropdown-menu.user-dropdown .title-text > p:first-child::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .private-email-item > span:first-child::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .el-table .table-text.my-text::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .el-table .table-text.my-rank::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .level_tab_btn > div > p.text::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 1px 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* 基础等级图标、等级标题（保持块级定位紧贴图标右侧）、经验阶梯、进度条、升阶任务及月度能力贡献详情区 */\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-icon {\n  background-image: none !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-md, 6px) !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-disc {\n  position: relative !important;\n  width: 168px !important;\n  max-width: calc(100% - 95px) !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-disc::after {\n  content: \"\" !important;\n  position: absolute !important;\n  top: 16px !important;\n  bottom: 16px !important;\n  left: 0 !important;\n  right: 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-details {\n  flex: 1 1 auto !important;\n  min-width: 220px !important;\n  min-height: 92px !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-exp,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .el-progress,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-notice,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-details {\n  position: relative !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-exp *,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .el-progress *,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-notice *,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-details * {\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-exp::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .el-progress::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-notice::after,\nhtml[data-mcdev-privacy-sensitive=\"true\"] .contribute-container .contribute .contribute-details::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 2px 0 !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-md, 6px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .level .level-notice::after {\n  inset: 6px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-sunken, #242321)) !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .authInfo {\n  position: relative !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .authInfo * {\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  text-shadow: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .authInfo::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 8px !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask-sunken, #242321)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n  pointer-events: none !important;\n  z-index: 6 !important;\n}\n\n/* 账号管理页中的「我的收益 / 未提取收益 / 我的竞拍保证金」首帧防闪现（隐藏收益或隐藏敏感资料任一开启均遮盖） */\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .el-col.money:not(:has(.backDeposit)),\nhtml[data-mcdev-privacy-income=\"true\"] .body .userContent .el-col.money:not(:has(.backDeposit)) {\n  font-size: 0 !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  user-select: none !important;\n  -webkit-user-select: none !important;\n}\n\nhtml[data-mcdev-privacy-sensitive=\"true\"] .body .userContent .el-col.money:not(:has(.backDeposit))::before,\nhtml[data-mcdev-privacy-income=\"true\"] .body .userContent .el-col.money:not(:has(.backDeposit))::before {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 124px !important;\n  height: 18px !important;\n  vertical-align: middle !important;\n  background-color: var(--mcdev-mask-bg, var(--mcdev-privacy-mask, #33312f)) !important;\n  border-radius: var(--mcdev-radius-sm, 4px) !important;\n}\n";

  /* 在局部沙箱对象上初始化与桌面扩展完全一致的 Theme Pack SDK、自研调色板与隐私防护引擎 */
  const localScope = {
    MCDEV_BUILTIN_PACKS: [{"schemaVersion":1,"id":"warm-wood","name":"居家木纹","shortName":"居家木纹","version":"1.0.0","author":"MCDevTheme Official","description":"手绘卡通横向木纹侧栏与简约轻凹槽选定，搭配干净暖奶油纯色画布与柔和扁平纯色按键。","scheme":"light","family":"wood","preview":{"header":"#fcf8f0","sidebar":"#e6cda6","canvas":"#f6f0e4","card":"#fffdf9","border":"#dfd0b8","accent":"#9a6338","text":"#3d2a1b"},"palette":{"primary":"#945d32","primaryHover":"#7f4e28","primaryActive":"#6b401f","canvas":"#f6f0e4","surface":"#fffdf9","header":"#fcf8f0","sidebar":"#e8cfa8","text":"#3d2a1b"},"tokens":{"--mcdev-bg-canvas":"#f6f0e4","--mcdev-bg-sidebar":"#e8cfa8","--mcdev-bg-header":"#fcf8f0","--mcdev-bg-surface":"#fffdf9","--mcdev-primary":"#945d32","--mcdev-text-primary":"#3d2a1b","--mcdev-link":"#8c552b"}},{"schemaVersion":1,"id":"industrial-slate","name":"极简工业","shortName":"极简工业","version":"1.0.0","author":"MCDevTheme SDK Example","description":"【开发者标准示例】硬朗纯色块与零圆角极简工业风：深板岩灰蓝通栏侧边栏、纯净浅灰画布、纯白直角卡片与极简细线表格，零纹理零投影，适合作为自制主题包的入门参考模板。","scheme":"light","family":"custom","preview":{"header":"#ffffff","sidebar":"#3d4a57","canvas":"#f0f2f4","surface":"#ffffff","border":"#dcdfe4","accent":"#3d4a57","text":"#3a424a"},"palette":{"primary":"#3d4a57","primaryHover":"#303b46","primaryActive":"#252e37","canvas":"#f0f2f4","surface":"#ffffff","header":"#ffffff","sidebar":"#3d4a57","text":"#3a424a"},"assets":{},"tokens":{"--mcdev-bg-canvas":"#f0f2f4","--mcdev-bg-canvas-image":"none","--mcdev-bg-sidebar":"#3d4a57","--mcdev-bg-sidebar-image":"none","--mcdev-bg-header":"#ffffff","--mcdev-bg-header-image":"none","--mcdev-bg-surface":"#ffffff","--mcdev-bg-surface-image":"none","--mcdev-bg-surface-alt":"#f4f5f7","--mcdev-bg-surface-hover":"#eef1f4","--mcdev-bg-surface-sunken":"#f4f5f7","--mcdev-bg-surface-deep":"#e6e9ed","--mcdev-bg-overlay":"rgba(31, 39, 48, 0.45)","--mcdev-loading-bg":"rgba(240, 242, 244, 0.88)","--mcdev-header-text":"#3a424a","--mcdev-header-text-muted":"#6c747e","--mcdev-header-shadow":"none","--mcdev-text-primary":"#3a424a","--mcdev-text-secondary":"#5c646d","--mcdev-text-muted":"#828a94","--mcdev-text-disabled":"#7a8490","--mcdev-text-on-primary":"#ffffff","--mcdev-text-on-secondary":"#3a424a","--mcdev-border-strong":"#c4cbd3","--mcdev-border-subtle":"#dcdfe4","--mcdev-border-hairline":"#eaedf0","--mcdev-border-width":"1px","--mcdev-card-border-width":"1px","--mcdev-focus-ring":"#3d4a57","--mcdev-sort-caret":"#8c949e","--mcdev-primary":"#3d4a57","--mcdev-primary-hover":"#303b46","--mcdev-primary-active":"#252e37","--mcdev-primary-shadow":"transparent","--mcdev-primary-tint":"#526374","--mcdev-primary-soft":"#ebeff3","--mcdev-link":"#3d4a57","--mcdev-link-hover":"#252e37","--mcdev-accent-shadow":"transparent","--mcdev-secondary-bg":"#ffffff","--mcdev-secondary-hover":"#f3f5f7","--mcdev-secondary-active":"#e8ecf0","--mcdev-secondary-shadow":"transparent","--mcdev-secondary-border":"#cfd5dc","--mcdev-disabled-bg":"#f4f5f7","--mcdev-disabled-border":"#dfe3e8","--mcdev-disabled-text":"#a6adb6","--mcdev-disabled-shadow":"none","--mcdev-danger":"#b83b45","--mcdev-danger-hover":"#9e3039","--mcdev-danger-active":"#85262e","--mcdev-danger-shadow":"transparent","--mcdev-danger-text":"#b83b45","--mcdev-warning":"#c08224","--mcdev-warning-text":"#8f5e14","--mcdev-info":"#3d4a57","--mcdev-info-text":"#3d4a57","--mcdev-success-text":"#3d4a57","--mcdev-input-bg":"#ffffff","--mcdev-input-hover-bg":"#ffffff","--mcdev-input-border":"#d5d9df","--mcdev-input-hover-border":"#9fa8b3","--mcdev-input-focus-border":"#3d4a57","--mcdev-input-shadow":"none","--mcdev-input-hover-shadow":"none","--mcdev-input-focus-shadow":"none","--mcdev-placeholder":"#9ca3ac","--mcdev-select-bg":"#ffffff","--mcdev-select-hover-bg":"#f7f8fa","--mcdev-select-focus-bg":"#ffffff","--mcdev-select-text":"#3a424a","--mcdev-select-placeholder":"#9ca3ac","--mcdev-select-caret":"#5c646d","--mcdev-select-border":"#d5d9df","--mcdev-select-shadow":"none","--mcdev-select-hover-shadow":"none","--mcdev-select-focus-shadow":"none","--mcdev-select-pad-bottom":"0px","--mcdev-nav-item-bg":"transparent","--mcdev-nav-item-hover":"#485665","--mcdev-nav-item-active-bg":"#2d3741","--mcdev-nav-item-active-border":"transparent","--mcdev-nav-item-active-text":"#ffffff","--mcdev-nav-indicator":"#8ba3ba","--mcdev-switch-off-bg":"#c5ccd4","--mcdev-tab-bg":"#f4f5f7","--mcdev-tab-hover-bg":"#e9ecef","--mcdev-tab-active-bg":"#3d4a57","--mcdev-tab-active-text":"#ffffff","--mcdev-tab-active-indicator":"#3d4a57","--mcdev-table-header-bg":"#f4f5f7","--mcdev-table-header-image":"none","--mcdev-table-row-bg":"#ffffff","--mcdev-table-row-alt-bg":"#ffffff","--mcdev-table-row-hover-bg":"#f7f9fb","--mcdev-table-border":"#eaedf0","--mcdev-radius-sm":"0px","--mcdev-radius-md":"0px","--mcdev-radius-lg":"0px","--mcdev-specular-top":"transparent","--mcdev-specular-bottom":"transparent","--mcdev-card-shadow":"none","--mcdev-dialog-shadow":"none","--mcdev-btn-bottom-pad":"0px","--mcdev-btn-press-pad":"0px","--mcdev-btn-primary-shadow":"none","--mcdev-btn-primary-hover-shadow":"none","--mcdev-btn-primary-active-shadow":"none","--mcdev-btn-secondary-shadow":"none","--mcdev-btn-secondary-hover-shadow":"none","--mcdev-btn-secondary-active-shadow":"none","--mcdev-btn-danger-shadow":"none","--mcdev-btn-danger-hover-shadow":"none","--mcdev-btn-danger-active-shadow":"none","--mcdev-btn-neutral-shadow":"none","--mcdev-btn-neutral-hover-shadow":"none","--mcdev-scroll-track":"#eaedf0","--mcdev-scroll-thumb":"#b8c0c9","--mcdev-scroll-thumb-hover":"#8e99a6","--mc-core-off-black":"#ffffff","--mc-core-rich-black":"#3a424a","--mc-core-grey-6":"#ffffff","--mc-core-grey-5":"#f0f2f4","--mc-core-grey-4":"#dcdfe4","--mc-core-grey-3":"#828a94","--mc-core-grey-2":"#5c646d","--mc-core-grey-1":"#3a424a","--mc-default-focus":"#3d4a57","--mcdev-font-sans":"\"Inter\", \"Segoe UI\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif","--mcdev-font-heading":"\"Inter\", \"Segoe UI\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"},"extraCss":"/* 极简工业 v2：零圆角、零纹理、零阴影，深板岩灰蓝侧栏 + 极简纯白/浅灰纯色块 */\n{{theme}} .navbar {\n  background-color: #ffffff !important;\n  background-image: none !important;\n  border-bottom: 1px solid #dcdfe4 !important;\n  box-shadow: none !important;\n}\n{{theme}} .sidebar-logo-container {\n  background-color: #34404c !important;\n  background-image: none !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: none !important;\n}\n{{theme}} .sidebar-logo-container .sidebar-logo {\n  filter: none !important;\n}\n{{theme}} .sidebar-logo-container * {\n  color: #edf1f5 !important;\n}\n{{theme}} #app .sidebar-container {\n  background-color: #3d4a57 !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n{{theme}} #app .sidebar-container > .el-scrollbar {\n  border-right: none !important;\n}\n{{theme}} .sidebar-container .menu {\n  padding: 0 0 20px !important;\n}\n{{theme}} .sidebar-container .menu .source .sources {\n  padding: 4px 0 !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;\n}\n{{theme}} .sidebar-container .menu .source .sources .source-item .parent,\n{{theme}} .sidebar-container .menu .source .sources .source-item .source-title,\n{{theme}} .sidebar-container .menu-title {\n  color: #93a3b4 !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-child {\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 18px !important;\n  height: 42px !important;\n  min-height: 42px !important;\n  border-radius: 0 !important;\n  border: none !important;\n  background: transparent !important;\n  color: #cdd6df !important;\n  font-weight: 500 !important;\n  box-shadow: none !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab:hover,\n{{theme}} .sidebar-container .source-child:hover {\n  background: #485665 !important;\n  color: #ffffff !important;\n  border: none !important;\n}\n{{theme}} .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-item.active > .child .child-item.active .source-child,\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab.active {\n  background: #2c3640 !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  border: none !important;\n  box-shadow: inset 3px 0 0 #8ba3ba !important;\n}\n{{theme}} .banner,\n{{theme}} .news,\n{{theme}} .guides,\n{{theme}} .datas,\n{{theme}} .publish-container,\n{{theme}} .works-list,\n{{theme}} .el-card,\n{{theme}} .el-dialog,\n{{theme}} .el-message-box,\n{{theme}} .el-table,\n{{theme}} .el-input__inner,\n{{theme}} .el-textarea__inner,\n{{theme}} .el-select .el-input__inner,\n{{theme}} .el-select-dropdown,\n{{theme}} .el-button,\n{{theme}} .MC_Button,\n{{theme}} .MC_Button_Primary,\n{{theme}} .MC_Button_Secondary,\n{{theme}} .MC_Checkbox_box,\n{{theme}} .el-checkbox__inner,\n{{theme}} .el-checkbox.is-bordered,\n{{theme}} .el-radio.is-bordered,\n{{theme}} .el-checkbox-button__inner,\n{{theme}} .el-radio-button__inner,\n{{theme}} .el-pagination button,\n{{theme}} .el-pager li,\n{{theme}} .el-tag,\n{{theme}} .mcdev-sw-trigger,\n{{theme}} .mcdev-sw-panel,\n{{theme}} .mcdev-sw-option,\n{{theme}} .mcdev-sw-mini,\n{{theme}} .mcdev-sw-import,\n{{theme}} .mcdev-sw-restore,\n{{theme}} .mcdev-sw-desc-panel,\n{{theme}} .mcdev-sw-confirm,\n{{theme}} .mcdev-sw-confirm-cancel,\n{{theme}} .mcdev-sw-confirm-ok,\n{{theme}} .theme-card,\n{{theme}} .mini-action,\n{{theme}} .navbar .right-menu .menu-button,\n{{theme}} .navbar .right-menu .img-border,\n{{theme}} .navbar .right-menu .img-border img,\n{{theme}} .datas .item,\n{{theme}} .tabs .tab-box .MC_linkListC_tile,\n{{theme}} .tabs .tab-box .tab-item {\n  border-radius: 0 !important;\n}\n{{theme}} .banner,\n{{theme}} .news,\n{{theme}} .guides,\n{{theme}} .datas,\n{{theme}} .publish-container,\n{{theme}} .works-list,\n{{theme}} .el-card,\n{{theme}} .el-table {\n  border: 1px solid #e1e4e8 !important;\n  box-shadow: none !important;\n}\n{{theme}} .el-table th.el-table__cell,\n{{theme}} .el-table thead th {\n  background-color: #f4f5f7 !important;\n  color: #606770 !important;\n  font-weight: 600 !important;\n  border-bottom: 1px solid #e4e7ec !important;\n}\n{{theme}} .el-table td.el-table__cell,\n{{theme}} .el-table tbody td {\n  background-color: #ffffff !important;\n  color: #3a424a !important;\n  border-bottom: 1px solid #edf0f3 !important;\n}\n{{theme}} .el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {\n  background-color: #f7f9fb !important;\n}\n{{theme}} .el-checkbox__inner,\n{{theme}} .MC_Checkbox_box {\n  background-color: #ffffff !important;\n  border: 1px solid #ccd2da !important;\n  box-shadow: none !important;\n}\n{{theme}} .el-checkbox__input.is-checked .el-checkbox__inner,\n{{theme}} .el-checkbox__input.is-indeterminate .el-checkbox__inner {\n  background-color: #3d4a57 !important;\n  border-color: #3d4a57 !important;\n}\n{{theme}} .navbar .right-menu .menu-button,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger {\n  background: #ffffff !important;\n  color: #3a424a !important;\n  border: 1px solid #d5d9df !important;\n  box-shadow: none !important;\n}\n{{theme}} .navbar .right-menu .menu-button:hover,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger:hover {\n  background: #f3f5f7 !important;\n  border-color: #3d4a57 !important;\n  color: #252e37 !important;\n}\n{{theme}} .navbar .right-menu .img-border {\n  border: 1px solid #c4cbd3 !important;\n}\n{{theme}} .navbar .icon_problem,\n{{theme}} .navbar .icon_mail,\n{{theme}} .navbar .icon_logout,\n{{theme}} .navbar .icon_tab_menu,\n{{theme}} .navbar .icon_tab_more,\n{{theme}} .icon-filter {\n  filter: brightness(0) saturate(100%) invert(26%) sepia(14%) saturate(560%) hue-rotate(170deg) brightness(92%) contrast(90%) !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  background-color: #f4f5f7 !important;\n  border: 1px solid #dcdfe4 !important;\n  color: #4b535c !important;\n  box-shadow: none !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile:hover,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent):hover {\n  background-color: #eaedf1 !important;\n  border-color: #b4bcc6 !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background: #3d4a57 !important;\n  color: #ffffff !important;\n  border-color: #3d4a57 !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active *,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #ffffff !important;\n}\n{{theme}} .icon_pe_selected,\n{{theme}} .icon_pc_selected,\n{{theme}} .icon_international_selected,\n{{theme}} .tabs .tab-item.active .icon-box {\n  filter: brightness(0) invert(1) opacity(0.96) !important;\n}\n{{theme}} .down,\n{{theme}} .down > i {\n  color: #3d4a57 !important;\n  border-top-color: #3d4a57 !important;\n}\n{{theme}} .el-dialog,\n{{theme}} .el-message-box,\n{{theme}} .el-select-dropdown,\n{{theme}} .mcdev-sw-panel {\n  background-color: #ffffff !important;\n  border: 1px solid #c4cbd3 !important;\n  box-shadow: none !important;\n}\n{{theme}} .el-dialog__header,\n{{theme}} .el-message-box__header,\n{{theme}} .el-drawer__header {\n  background-color: #f4f5f7 !important;\n  border-bottom: 1px solid #e1e4e8 !important;\n}\n{{theme}} .mcdev-sw-option {\n  background-color: #f4f5f7 !important;\n  border: 1px solid #e1e4e8 !important;\n  color: #3a424a !important;\n}\n{{theme}} .mcdev-sw-option:hover {\n  background-color: #e9edf1 !important;\n  border-color: #b5bec8 !important;\n}\n{{theme}} .mcdev-sw-option.is-active {\n  background-color: #3d4a57 !important;\n  border-color: #3d4a57 !important;\n  color: #ffffff !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove,\n{{theme}} .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle {\n  color: rgba(255, 255, 255, 0.85) !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove:hover,\n{{theme}} .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover {\n  color: #ffffff !important;\n  background: rgba(0, 0, 0, 0.22) !important;\n}\n{{theme}} .popup-header {\n  background-color: #ffffff !important;\n  border-bottom: 1px solid #dcdfe4 !important;\n}\n{{theme}} .theme-card {\n  background-color: #ffffff !important;\n  border-color: #dcdfe4 !important;\n  box-shadow: none !important;\n}\n{{theme}} .theme-card.is-selected {\n  background-color: #edf1f5 !important;\n  border-color: #3d4a57 !important;\n  box-shadow: inset 3px 0 0 #3d4a57 !important;\n}"},{"schemaVersion":1,"id":"yolk-cookie","name":"奶油曲奇","shortName":"奶油曲奇","version":"1.0.0","author":"MCDevTheme Community Pack","description":"治愈系奶油曲奇甜品风：保留经典复古蓝纸标与12瓣花边饼干侧栏背景，搭配纯净温润的酥烤奶油金色按钮与奶霜卡片。","scheme":"light","family":"custom","preview":{"header":"#fff9ec","sidebar":"#f8e2ad","canvas":"#fbf4e3","surface":"#fffdf7","border":"#e5cc99","accent":"#d6b065","text":"#4a2810"},"palette":{"primary":"#d6b065","primaryHover":"#c89e4e","primaryActive":"#b88d3d","canvas":"#fbf4e3","surface":"#fffdf7","header":"#fff9ec","sidebar":"#f8e2ad","text":"#4a2a12"},"assets":{"cookieSidebar":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='168' viewBox='0 0 180 168'><g fill='none'><g opacity='0.24' transform='rotate(-14 138 38)'><rect x='116' y='24' width='42' height='26' rx='3' fill='%232372c4'/><circle cx='125' cy='33' r='2.1' fill='%23ffffff'/><circle cx='135' cy='31' r='2.1' fill='%23ffffff'/><circle cx='146' cy='35' r='2.1' fill='%23ffffff'/><circle cx='130' cy='42' r='2' fill='%23ffffff'/><circle cx='141' cy='43' r='1.8' fill='%23ffffff'/></g><g opacity='0.22' transform='rotate(11 40 132)'><rect x='20' y='118' width='38' height='22' rx='3' fill='%232372c4'/><path d='M26 118v22M33 118v22M40 118v22M47 118v22M54 118v22' stroke='%23ffffff' stroke-width='1.5'/></g><circle cx='98' cy='82' r='7.5' stroke='%232372c4' stroke-opacity='0.25' stroke-width='3.2'/><g opacity='0.28' transform='translate(48 48)'><circle cx='0' cy='0' r='29' fill='%23ffffff'/><circle cx='0' cy='-22' r='6.5' fill='%238c431f'/><circle cx='11' cy='-19' r='6.5' fill='%238c431f'/><circle cx='19' cy='-11' r='6.5' fill='%238c431f'/><circle cx='22' cy='0' r='6.5' fill='%238c431f'/><circle cx='19' cy='11' r='6.5' fill='%238c431f'/><circle cx='11' cy='19' r='6.5' fill='%238c431f'/><circle cx='0' cy='22' r='6.5' fill='%238c431f'/><circle cx='-11' cy='19' r='6.5' fill='%238c431f'/><circle cx='-19' cy='11' r='6.5' fill='%238c431f'/><circle cx='-22' cy='0' r='6.5' fill='%238c431f'/><circle cx='-19' cy='-11' r='6.5' fill='%238c431f'/><circle cx='-11' cy='-19' r='6.5' fill='%238c431f'/><circle cx='0' cy='0' r='21' fill='%23f4c65a' stroke='%23c98732' stroke-width='1.4'/><circle cx='0' cy='0' r='17.5' stroke='%23b06a26' stroke-width='1' stroke-dasharray='3 3'/><circle cx='-7' cy='-7' r='2.5' fill='%238c431f'/><circle cx='7' cy='-5' r='2.4' fill='%238c431f'/><circle cx='1' cy='8' r='2.5' fill='%238c431f'/><circle cx='-9' cy='5' r='2.2' fill='%238c431f'/><circle cx='10' cy='5' r='2.1' fill='%238c431f'/></g><g opacity='0.26' transform='translate(134 122) scale(0.88)'><circle cx='0' cy='0' r='29' fill='%23ffffff'/><circle cx='0' cy='-22' r='6.5' fill='%238c431f'/><circle cx='11' cy='-19' r='6.5' fill='%238c431f'/><circle cx='19' cy='-11' r='6.5' fill='%238c431f'/><circle cx='22' cy='0' r='6.5' fill='%238c431f'/><circle cx='19' cy='11' r='6.5' fill='%238c431f'/><circle cx='11' cy='19' r='6.5' fill='%238c431f'/><circle cx='0' cy='22' r='6.5' fill='%238c431f'/><circle cx='-11' cy='19' r='6.5' fill='%238c431f'/><circle cx='-19' cy='11' r='6.5' fill='%238c431f'/><circle cx='-22' cy='0' r='6.5' fill='%238c431f'/><circle cx='-19' cy='-11' r='6.5' fill='%238c431f'/><circle cx='-11' cy='-19' r='6.5' fill='%238c431f'/><circle cx='0' cy='0' r='21' fill='%23f4c65a' stroke='%23c98732' stroke-width='1.4'/><circle cx='0' cy='0' r='17.5' stroke='%23b06a26' stroke-width='1' stroke-dasharray='3 3'/><circle cx='-6' cy='-6' r='2.5' fill='%238c431f'/><circle cx='8' cy='-4' r='2.4' fill='%238c431f'/><circle cx='2' cy='8' r='2.5' fill='%238c431f'/><circle cx='-8' cy='6' r='2.2' fill='%238c431f'/></g></g></svg>","cookieHeader":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='58' viewBox='0 0 200 58'><g fill='none'><path d='M0 14h200M0 30h200M0 46h200M24 0v58M56 0v58M88 0v58M120 0v58M152 0v58M184 0v58' stroke='%23e8b84f' stroke-opacity='0.13' stroke-width='1'/><circle cx='40' cy='22' r='5' stroke='%232570bd' stroke-opacity='0.14' stroke-width='2.2'/><circle cx='158' cy='36' r='2.5' fill='%239c5224' fill-opacity='0.16'/><circle cx='168' cy='28' r='2' fill='%239c5224' fill-opacity='0.14'/><circle cx='112' cy='20' r='2' fill='%232570bd' fill-opacity='0.16'/></g></svg>"},"tokens":{"--mcdev-bg-canvas":"#fbf4e3","--mcdev-bg-canvas-image":"none","--mcdev-bg-sidebar":"#f8e2ad","--mcdev-bg-sidebar-image":"var(--mcdev-asset-cookieSidebar)","--mcdev-bg-header":"#fff9ec","--mcdev-bg-header-image":"var(--mcdev-asset-cookieHeader)","--mcdev-bg-surface":"#fffdf7","--mcdev-bg-surface-image":"none","--mcdev-bg-surface-alt":"#faf0d8","--mcdev-bg-surface-hover":"#f4e2bc","--mcdev-bg-surface-sunken":"#f6ebd2","--mcdev-bg-surface-deep":"#ebd8ae","--mcdev-bg-overlay":"rgba(74, 42, 18, 0.36)","--mcdev-loading-bg":"rgba(251, 244, 227, 0.85)","--mcdev-header-text":"#4d2b12","--mcdev-header-text-muted":"#8a6239","--mcdev-header-shadow":"none","--mcdev-text-primary":"#4a2a12","--mcdev-text-secondary":"#704926","--mcdev-text-muted":"#96714a","--mcdev-text-disabled":"#8a6c4b","--mcdev-text-on-primary":"#40210c","--mcdev-text-on-secondary":"#5c3618","--mcdev-border-strong":"#c8a057","--mcdev-border-subtle":"#e7cf9c","--mcdev-border-hairline":"#f1e0be","--mcdev-border-width":"1px","--mcdev-card-border-width":"1px","--mcdev-focus-ring":"rgba(204, 160, 82, 0.36)","--mcdev-sort-caret":"#be9652","--mcdev-primary":"#d6b065","--mcdev-primary-hover":"#c89e4e","--mcdev-primary-active":"#b88d3d","--mcdev-primary-shadow":"transparent","--mcdev-primary-tint":"#c89e4e","--mcdev-primary-soft":"#f7e8c6","--mcdev-link":"#8f6524","--mcdev-link-hover":"#6e4b16","--mcdev-accent-shadow":"rgba(184, 141, 61, 0.22)","--mcdev-secondary-bg":"#f7ebd0","--mcdev-secondary-hover":"#efd8a8","--mcdev-secondary-active":"#e4c68b","--mcdev-secondary-shadow":"transparent","--mcdev-secondary-border":"#d9b878","--mcdev-disabled-bg":"#f3ead6","--mcdev-disabled-border":"#e2d1b1","--mcdev-disabled-text":"#ae9170","--mcdev-disabled-shadow":"none","--mcdev-danger":"#c44536","--mcdev-danger-hover":"#aa372a","--mcdev-danger-active":"#8f2c20","--mcdev-danger-shadow":"transparent","--mcdev-danger-text":"#b83b2c","--mcdev-warning":"#c78e28","--mcdev-warning-text":"#966614","--mcdev-info":"#c89e4e","--mcdev-info-text":"#8c6422","--mcdev-success-text":"#8f6524","--mcdev-input-bg":"#fffefb","--mcdev-input-hover-bg":"#fffaf0","--mcdev-input-border":"#e0c285","--mcdev-input-hover-border":"#cca255","--mcdev-input-focus-border":"#c49847","--mcdev-input-shadow":"none","--mcdev-input-hover-shadow":"none","--mcdev-input-focus-shadow":"0 0 0 3px rgba(214, 176, 101, 0.26)","--mcdev-placeholder":"#b09068","--mcdev-select-bg":"#fffefb","--mcdev-select-hover-bg":"#fcf2dd","--mcdev-select-focus-bg":"#fffefb","--mcdev-select-text":"#4a2a12","--mcdev-select-placeholder":"#b09068","--mcdev-select-caret":"#8f6524","--mcdev-select-border":"#e0c285","--mcdev-select-shadow":"none","--mcdev-select-hover-shadow":"none","--mcdev-select-focus-shadow":"0 0 0 3px rgba(214, 176, 101, 0.26)","--mcdev-select-pad-bottom":"0px","--mcdev-nav-item-bg":"transparent","--mcdev-nav-item-hover":"rgba(255, 251, 240, 0.68)","--mcdev-nav-item-active-bg":"#fffaf0","--mcdev-nav-item-active-border":"#c49a4c","--mcdev-nav-item-active-text":"#4a2710","--mcdev-nav-indicator":"#c89e4e","--mcdev-switch-off-bg":"#dfc590","--mcdev-tab-bg":"#f6e7c6","--mcdev-tab-hover-bg":"#efd8a8","--mcdev-tab-active-bg":"#d6b065","--mcdev-tab-active-text":"#40210c","--mcdev-tab-active-indicator":"#c89e4e","--mcdev-table-header-bg":"#faeed4","--mcdev-table-header-image":"none","--mcdev-table-row-bg":"#fffdf7","--mcdev-table-row-alt-bg":"#fdf8eb","--mcdev-table-row-hover-bg":"#f8ebd0","--mcdev-table-border":"#eedab4","--mcdev-radius-sm":"8px","--mcdev-radius-md":"12px","--mcdev-radius-lg":"16px","--mcdev-specular-top":"transparent","--mcdev-specular-bottom":"transparent","--mcdev-card-shadow":"0 4px 14px rgba(148, 104, 38, 0.07)","--mcdev-dialog-shadow":"0 18px 42px rgba(96, 58, 18, 0.2)","--mcdev-btn-bottom-pad":"0px","--mcdev-btn-press-pad":"0px","--mcdev-btn-primary-shadow":"0 2px 0 #b3893b","--mcdev-btn-primary-hover-shadow":"0 2px 6px rgba(184, 141, 61, 0.28), 0 2px 0 #9f772e","--mcdev-btn-primary-active-shadow":"inset 0 2px 4px rgba(102, 68, 18, 0.24)","--mcdev-btn-secondary-shadow":"none","--mcdev-btn-secondary-hover-shadow":"0 2px 6px rgba(164, 118, 44, 0.14)","--mcdev-btn-secondary-active-shadow":"none","--mcdev-btn-danger-shadow":"none","--mcdev-btn-danger-hover-shadow":"none","--mcdev-btn-danger-active-shadow":"none","--mcdev-btn-neutral-shadow":"none","--mcdev-btn-neutral-hover-shadow":"none","--mcdev-scroll-track":"#f6ead0","--mcdev-scroll-thumb":"#d6ae62","--mcdev-scroll-thumb-hover":"#be9244","--mc-core-off-black":"#fffdf7","--mc-core-rich-black":"#4a2a12","--mc-core-grey-6":"#fffdf7","--mc-core-grey-5":"#fbf4e3","--mc-core-grey-4":"#e7cf9c","--mc-core-grey-3":"#96714a","--mc-core-grey-2":"#704926","--mc-core-grey-1":"#4a2a12","--mc-default-focus":"#c89e4e","--mcdev-font-sans":"\"PingFang SC\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif","--mcdev-font-heading":"\"PingFang SC\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"},"extraCss":"/* 奶油曲奇：还原经典蓝贴纸与花边曲奇侧栏背景，控件统一温润酥烤奶油金色零杂色 */\n{{theme}} .navbar,\n{{theme}} .sidebar-logo-container {\n  background-color: #fff9ec !important;\n  background-image: var(--mcdev-asset-cookieHeader) !important;\n  background-size: 200px 60px !important;\n  background-repeat: repeat-x !important;\n  border-bottom: 2px solid #e0be78 !important;\n}\n{{theme}} .sidebar-logo-container {\n  background-position: 0 0 !important;\n}\n{{theme}} .navbar {\n  background-position: -240px 0 !important;\n}\n{{theme}} #app .sidebar-container {\n  background-size: 180px 168px !important;\n}\n{{theme}} #app .sidebar-container > .el-scrollbar {\n  border-right: 1.5px solid #d6b065 !important;\n}\n{{theme}} .sidebar-container .menu .source .sources {\n  padding: 8px 0 !important;\n  border-bottom: 1.5px dashed rgba(154, 108, 42, 0.24) !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-child {\n  width: calc(100% - 22px) !important;\n  margin: 4px 11px !important;\n  padding: 0 14px !important;\n  height: 39px !important;\n  min-height: 39px !important;\n  border-radius: 12px !important;\n  color: #5c3416 !important;\n  border: 1.5px solid transparent !important;\n  font-weight: 600 !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab:hover,\n{{theme}} .sidebar-container .source-child:hover {\n  background: rgba(255, 252, 242, 0.74) !important;\n  border-color: #d9b268 !important;\n  color: #42220c !important;\n}\n{{theme}} .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-item.active > .child .child-item.active .source-child,\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab.active {\n  background: #fffaf0 !important;\n  color: #45240d !important;\n  font-weight: 700 !important;\n  border: 1.5px solid #c49a4c !important;\n  box-shadow: inset 4px 0 0 #d6b065, 0 2px 0 rgba(182, 138, 60, 0.24) !important;\n}\n{{theme}} .banner,\n{{theme}} .news,\n{{theme}} .guides,\n{{theme}} .datas,\n{{theme}} .publish-container,\n{{theme}} .works-list {\n  border: 1.5px solid #e5ca92 !important;\n}\n{{theme}} .navbar .right-menu .menu-button,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger {\n  background: #fffdf7 !important;\n  color: #543014 !important;\n  border: 1.5px solid #dfc080 !important;\n  border-radius: 12px !important;\n  box-shadow: 0 2px 0 rgba(186, 142, 62, 0.22) !important;\n}\n{{theme}} .navbar .right-menu .menu-button:hover,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger:hover {\n  background: #f5e4be !important;\n  border-color: #c89e4e !important;\n  color: #40210c !important;\n}\n{{theme}} .navbar .right-menu .img-border {\n  border: 2px solid #d6b065 !important;\n  border-radius: 50% !important;\n}\n{{theme}} .navbar .icon_problem,\n{{theme}} .navbar .icon_mail,\n{{theme}} .navbar .icon_logout,\n{{theme}} .navbar .icon_tab_menu,\n{{theme}} .navbar .icon_tab_more,\n{{theme}} .icon-filter {\n  filter: brightness(0) saturate(100%) invert(24%) sepia(42%) saturate(920%) hue-rotate(350deg) brightness(86%) contrast(94%) !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 12px !important;\n  background-color: #f8ebd0 !important;\n  border: 1.5px solid #e2c588 !important;\n  color: #69411e !important;\n  box-shadow: none !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile:hover,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent):hover {\n  background-color: #efd8a8 !important;\n  border-color: #cfa75c !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background: #d6b065 !important;\n  color: #40210c !important;\n  border-color: #bd9446 !important;\n  box-shadow: 0 2px 0 #b0863a !important;\n  font-weight: 700 !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active *,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #40210c !important;\n}\n{{theme}} .icon_pe_selected,\n{{theme}} .icon_pc_selected,\n{{theme}} .icon_international_selected,\n{{theme}} .tabs .tab-item.active .icon-box {\n  filter: brightness(0) saturate(100%) invert(18%) sepia(42%) saturate(960%) hue-rotate(350deg) brightness(86%) contrast(95%) !important;\n}\n{{theme}} .down,\n{{theme}} .down > i {\n  color: #a87d32 !important;\n  border-top-color: #a87d32 !important;\n}\n{{theme}} .el-dialog__header,\n{{theme}} .el-message-box__header,\n{{theme}} .el-drawer__header {\n  background-color: #fff8e8 !important;\n  background-image: var(--mcdev-asset-cookieHeader) !important;\n  border-bottom: 2px solid #e0be78 !important;\n}\n{{theme}} .mcdev-sw-panel {\n  background-color: #fffdf7 !important;\n  border: 1.5px solid #d6b065 !important;\n  border-radius: 14px !important;\n  box-shadow: 0 16px 36px rgba(114, 76, 22, 0.16) !important;\n}\n{{theme}} .mcdev-sw-option {\n  background-color: #fbf2dd !important;\n  border: 1px solid #e6cb94 !important;\n  border-radius: 10px !important;\n  color: #4d2c12 !important;\n}\n{{theme}} .mcdev-sw-option:hover {\n  background-color: #efd8a8 !important;\n  border-color: #cfa75c !important;\n}\n{{theme}} .mcdev-sw-option.is-active {\n  background-color: #d6b065 !important;\n  border-color: #be9548 !important;\n  color: #40210c !important;\n  font-weight: 700 !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove {\n  color: rgba(64, 33, 12, 0.72) !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove:hover {\n  color: #40210c !important;\n  background: rgba(64, 33, 12, 0.12) !important;\n}\n{{theme}} .popup-header {\n  background-color: #f8e2ad !important;\n  background-image: var(--mcdev-asset-cookieSidebar) !important;\n  background-size: 164px 153px !important;\n  background-position: 6px -14px !important;\n  border-bottom: 2px solid #d6b065 !important;\n}\n{{theme}} .popup-header .brand-text p {\n  color: #6b431e !important;\n}\n{{theme}} .popup-header .master-switch input:checked + .switch-track {\n  background-color: #be9240 !important;\n  border-color: #a67c2e !important;\n}\n{{theme}} .theme-card {\n  background-color: #fffdf7 !important;\n  border-color: #e6cb94 !important;\n  border-radius: 12px !important;\n}\n{{theme}} .theme-card.is-selected {\n  background-color: #f6e7c6 !important;\n  border-color: #c89e4e !important;\n  box-shadow: 0 2px 0 rgba(196, 152, 72, 0.25) !important;\n}"},{"schemaVersion":1,"id":"amber-cinema","name":"橙色警告","shortName":"橙色警告","version":"1.0.0","author":"MCDevTheme Community Pack","description":"极夜黑橙高对比工业警示风：纯黑顶栏、#1B1B1B 深炭侧栏与卡片、醒目琥珀橙标题重点高亮与橙底黑字铭牌。","scheme":"dark","family":"custom","preview":{"header":"#000000","sidebar":"#1b1b1b","canvas":"#0f0f0f","card":"#1b1b1b","border":"#303030","accent":"#ff9000","text":"#f5f5f5","surface":"#1b1b1b"},"palette":{"primary":"#ff9000","primaryHover":"#ffa31a","primaryActive":"#e07d00","canvas":"#0f0f0f","surface":"#1b1b1b","header":"#000000","sidebar":"#1b1b1b","text":"#f2f2f2"},"tokens":{"--mcdev-bg-canvas":"#0f0f0f","--mcdev-bg-canvas-image":"none","--mcdev-bg-sidebar":"#1b1b1b","--mcdev-bg-sidebar-image":"none","--mcdev-bg-header":"#000000","--mcdev-bg-header-image":"none","--mcdev-bg-surface":"#1b1b1b","--mcdev-bg-surface-image":"none","--mcdev-bg-surface-alt":"#242424","--mcdev-bg-surface-hover":"#2d2d2d","--mcdev-bg-surface-sunken":"#131313","--mcdev-bg-surface-deep":"#050505","--mcdev-bg-overlay":"rgba(0, 0, 0, 0.78)","--mcdev-loading-bg":"rgba(10, 10, 10, 0.82)","--mcdev-header-text":"#ffffff","--mcdev-header-text-muted":"#b8b8b8","--mcdev-header-shadow":"none","--mcdev-text-primary":"#f5f5f5","--mcdev-text-secondary":"#cccccc","--mcdev-text-muted":"#949494","--mcdev-text-disabled":"#6b6b6b","--mcdev-text-on-primary":"#000000","--mcdev-text-on-secondary":"#f2f2f2","--mcdev-border-strong":"#3a3a3a","--mcdev-border-subtle":"#2c2c2c","--mcdev-border-hairline":"rgba(255, 255, 255, 0.08)","--mcdev-border-width":"1px","--mcdev-card-border-width":"1px","--mcdev-focus-ring":"rgba(255, 144, 0, 0.45)","--mcdev-sort-caret":"#8f8f8f","--mcdev-primary":"#ff9000","--mcdev-primary-hover":"#ffa31a","--mcdev-primary-active":"#e07d00","--mcdev-primary-shadow":"transparent","--mcdev-primary-tint":"#ff9e1b","--mcdev-primary-soft":"rgba(255, 144, 0, 0.16)","--mcdev-link":"#ff9914","--mcdev-link-hover":"#ffb74d","--mcdev-accent-shadow":"rgba(255, 144, 0, 0.28)","--mcdev-secondary-bg":"#262626","--mcdev-secondary-hover":"#333333","--mcdev-secondary-active":"#1e1e1e","--mcdev-secondary-shadow":"transparent","--mcdev-secondary-border":"#424242","--mcdev-disabled-bg":"#1a1a1a","--mcdev-disabled-border":"#2d2d2d","--mcdev-disabled-text":"#6b6b6b","--mcdev-disabled-shadow":"none","--mcdev-danger":"#d9363e","--mcdev-danger-hover":"#eb474f","--mcdev-danger-active":"#b8282f","--mcdev-danger-shadow":"transparent","--mcdev-danger-text":"#ff6b72","--mcdev-warning":"#ff9000","--mcdev-warning-text":"#ffad33","--mcdev-info":"#ff9000","--mcdev-info-text":"#ff9e1b","--mcdev-success-text":"#ff9914","--mcdev-input-bg":"#141414","--mcdev-input-hover-bg":"#1c1c1c","--mcdev-input-border":"#363636","--mcdev-input-hover-border":"#555555","--mcdev-input-focus-border":"#ff9000","--mcdev-input-shadow":"none","--mcdev-input-hover-shadow":"none","--mcdev-input-focus-shadow":"0 0 0 2px rgba(255, 144, 0, 0.3)","--mcdev-placeholder":"#7d7d7d","--mcdev-select-bg":"#141414","--mcdev-select-hover-bg":"#1e1e1e","--mcdev-select-focus-bg":"#141414","--mcdev-select-text":"#f5f5f5","--mcdev-select-placeholder":"#7d7d7d","--mcdev-select-caret":"#ff9000","--mcdev-select-border":"#383838","--mcdev-select-shadow":"none","--mcdev-select-hover-shadow":"none","--mcdev-select-focus-shadow":"0 0 0 2px rgba(255, 144, 0, 0.3)","--mcdev-select-pad-bottom":"0px","--mcdev-nav-item-bg":"transparent","--mcdev-nav-item-hover":"#262626","--mcdev-nav-item-active-bg":"#ff9000","--mcdev-nav-item-active-border":"#ff9000","--mcdev-nav-item-active-text":"#000000","--mcdev-nav-indicator":"#ff9000","--mcdev-switch-off-bg":"#3c3c3c","--mcdev-tab-bg":"#222222","--mcdev-tab-hover-bg":"#2f2f2f","--mcdev-tab-active-bg":"#ff9000","--mcdev-tab-active-text":"#000000","--mcdev-tab-active-indicator":"#ff9000","--mcdev-table-header-bg":"#141414","--mcdev-table-header-image":"none","--mcdev-table-row-bg":"#1b1b1b","--mcdev-table-row-alt-bg":"#1f1f1f","--mcdev-table-row-hover-bg":"#29231a","--mcdev-table-border":"#2d2d2d","--mcdev-radius-sm":"4px","--mcdev-radius-md":"6px","--mcdev-radius-lg":"8px","--mcdev-specular-top":"transparent","--mcdev-specular-bottom":"transparent","--mcdev-card-shadow":"0 2px 10px rgba(0, 0, 0, 0.45)","--mcdev-dialog-shadow":"0 18px 48px rgba(0, 0, 0, 0.78)","--mcdev-btn-bottom-pad":"0px","--mcdev-btn-press-pad":"0px","--mcdev-btn-primary-shadow":"none","--mcdev-btn-primary-hover-shadow":"0 0 12px rgba(255, 144, 0, 0.35)","--mcdev-btn-primary-active-shadow":"inset 0 1px 3px rgba(0, 0, 0, 0.38)","--mcdev-btn-secondary-shadow":"none","--mcdev-btn-secondary-hover-shadow":"none","--mcdev-btn-secondary-active-shadow":"none","--mcdev-btn-danger-shadow":"none","--mcdev-btn-danger-hover-shadow":"none","--mcdev-btn-danger-active-shadow":"none","--mcdev-btn-neutral-shadow":"none","--mcdev-btn-neutral-hover-shadow":"none","--mcdev-scroll-track":"#121212","--mcdev-scroll-thumb":"#3c3c3c","--mcdev-scroll-thumb-hover":"#ff9000","--mc-core-off-black":"#0f0f0f","--mc-core-rich-black":"#1b1b1b","--mc-core-grey-6":"#1b1b1b","--mc-core-grey-5":"#242424","--mc-core-grey-4":"#303030","--mc-core-grey-3":"#bdbdbd","--mc-core-grey-2":"#e8e8e8","--mc-core-grey-1":"#ffffff","--mc-core-green-5":"#ff9000","--mc-core-green-6":"#e07d00","--mc-core-green-3":"#ffa31a","--mc-core-green-2":"#ffb74d","--mc-default-focus":"#ff9000","--mcdev-font-sans":"\"Inter\", \"Helvetica Neue\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif","--mcdev-font-heading":"\"Inter\", \"Helvetica Neue\", \"Noto Sans SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"},"extraCss":"/* 橙色警告：纯黑顶栏、#1B1B1B 侧栏清晰分层、醒目琥珀橙黑字与高对比表格操作按钮 */\n{{theme}} .navbar,\n{{theme}} .sidebar-logo-container {\n  background-color: #000000 !important;\n  border-bottom: 2px solid #292929 !important;\n}\n{{theme}} #app .sidebar-container {\n  background-color: #1b1b1b !important;\n}\n{{theme}} #app .sidebar-container > .el-scrollbar {\n  border-right: 1px solid #2f2f2f !important;\n}\n{{theme}} .sidebar-container .menu .source .sources {\n  padding: 8px 0 !important;\n  border-bottom: 1px solid #2a2a2a !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-child {\n  width: calc(100% - 20px) !important;\n  margin: 4px 10px !important;\n  padding: 0 14px !important;\n  height: 38px !important;\n  min-height: 38px !important;\n  border-radius: 6px !important;\n  color: #dcdcdc !important;\n  border: 1px solid transparent !important;\n  font-weight: 600 !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab:hover,\n{{theme}} .sidebar-container .source-child:hover {\n  background: #292929 !important;\n  color: #ffffff !important;\n}\n{{theme}} .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-item.active > .child .child-item.active .source-child,\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab.active {\n  background: #ff9000 !important;\n  color: #000000 !important;\n  font-weight: 800 !important;\n  border: 1px solid #ff9000 !important;\n  box-shadow: 0 2px 10px rgba(255, 144, 0, 0.25) !important;\n}\n{{theme}} .banner,\n{{theme}} .news,\n{{theme}} .guides,\n{{theme}} .datas,\n{{theme}} .publish-container,\n{{theme}} .works-list {\n  border-color: #2e2e2e !important;\n}\n{{theme}} .navbar .right-menu .menu-button {\n  background: #1b1b1b !important;\n  color: #f0f0f0 !important;\n  border: 1px solid #363636 !important;\n  border-radius: 6px !important;\n}\n{{theme}} .navbar .right-menu .menu-button:hover {\n  background: #292929 !important;\n  border-color: #ff9000 !important;\n  color: #ff9000 !important;\n}\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger {\n  background: #ff9000 !important;\n  color: #000000 !important;\n  border: 1px solid #ff9000 !important;\n  border-radius: 6px !important;\n  font-weight: 800 !important;\n  box-shadow: none !important;\n}\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger:hover {\n  background: #ffa31a !important;\n  border-color: #ffa31a !important;\n  color: #000000 !important;\n}\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger .mcdev-sw-caret {\n  border-top-color: #000000 !important;\n}\n{{theme}} .navbar .right-menu .img-border {\n  border: 2px solid #ff9000 !important;\n  border-radius: 6px !important;\n}\n{{theme}} .navbar .icon_problem,\n{{theme}} .navbar .icon_mail,\n{{theme}} .navbar .icon_logout,\n{{theme}} .navbar .icon_tab_menu,\n{{theme}} .navbar .icon_tab_more,\n{{theme}} .icon-filter {\n  filter: brightness(0) invert(1) opacity(0.88) !important;\n}\n{{theme}} .navbar .menu-button:hover .icon_problem,\n{{theme}} .navbar .menu-button:hover .icon_mail {\n  filter: brightness(0) saturate(100%) invert(61%) sepia(96%) saturate(1950%) hue-rotate(1deg) brightness(102%) contrast(104%) !important;\n}\n/* 精准限定黑字仅作用于真正橙底主按钮，严禁误伤表格操作列与次级按钮 */\n{{theme}} .MC_Button_Primary.MC_Style_Green_5,\n{{theme}} .MC_Button_Primary.MC_Style_Green_5 *,\n{{theme}} .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2),\n{{theme}} .MC_Theme_Vanilla:not(.gbtn_grey):not(.grey_btn):not(.button-searchform):not(.btn-operate):not(.btn-operate-style) > .MC_Button_Primary:not(.MC_Style_Grey_2) *,\n{{theme}} .el-button--primary,\n{{theme}} .el-button--primary *,\n{{theme}} .el-button--success,\n{{theme}} .el-button--success * {\n  color: #000000 !important;\n  font-weight: 700 !important;\n}\n/* 表格操作列按钮（查看/更新/编辑/提交审核/更多）与灰色次级按钮强制高对比亮白字 */\n{{theme}} .MC_Theme_Vanilla.btn-operate > .MC_Button_Primary,\n{{theme}} .MC_Theme_Vanilla.btn-operate > .MC_Button_Primary *,\n{{theme}} .MC_Theme_Vanilla.btn-operate-style > .MC_Button_Primary,\n{{theme}} .MC_Theme_Vanilla.btn-operate-style > .MC_Button_Primary *,\n{{theme}} .MC_Theme_Vanilla.gbtn_grey > .MC_Button_Primary,\n{{theme}} .MC_Theme_Vanilla.gbtn_grey > .MC_Button_Primary *,\n{{theme}} .MC_Theme_Vanilla.grey_btn > .MC_Button_Primary,\n{{theme}} .MC_Theme_Vanilla.grey_btn > .MC_Button_Primary *,\n{{theme}} .MC_Theme_Vanilla.button-searchform > .MC_Button_Primary,\n{{theme}} .MC_Theme_Vanilla.button-searchform > .MC_Button_Primary *,\n{{theme}} .MC_Button_Primary.MC_Style_Grey_2,\n{{theme}} .MC_Button_Primary.MC_Style_Grey_2 *,\n{{theme}} .el-table__body .el-button--default,\n{{theme}} .el-table__body .el-button--default * {\n  color: #f2f2f2 !important;\n  font-weight: 600 !important;\n}\n{{theme}} .MC_Theme_Vanilla.btn-operate > .MC_Button_Primary:hover,\n{{theme}} .MC_Theme_Vanilla.btn-operate > .MC_Button_Primary:hover *,\n{{theme}} .MC_Theme_Vanilla.btn-operate-style > .MC_Button_Primary:hover,\n{{theme}} .MC_Theme_Vanilla.btn-operate-style > .MC_Button_Primary:hover * {\n  color: #ff9e1b !important;\n  border-color: #ff9000 !important;\n}\n/* 分页栏清晰区隔（#1B1B1B 非选中页码 + 亮白字，选中项橙底黑字） */\n{{theme}} .el-pagination .btn-prev,\n{{theme}} .el-pagination .btn-next,\n{{theme}} .el-pager li:not(.active) {\n  background-color: #1b1b1b !important;\n  border-color: #383838 !important;\n  color: #e8e8e8 !important;\n}\n{{theme}} .el-pager li.active {\n  background-color: #ff9000 !important;\n  border-color: #ff9000 !important;\n  color: #000000 !important;\n  font-weight: 800 !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 6px !important;\n  background-color: #1f1f1f !important;\n  border: 1px solid #363636 !important;\n  color: #dcdcdc !important;\n  box-shadow: none !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile:hover,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent):hover {\n  border-color: #ff9000 !important;\n  color: #ffffff !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background: #ff9000 !important;\n  color: #000000 !important;\n  border-color: #ff9000 !important;\n  font-weight: 800 !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active *,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #000000 !important;\n  font-weight: 800 !important;\n}\n{{theme}} .icon_pe_selected,\n{{theme}} .icon_pc_selected,\n{{theme}} .icon_international_selected,\n{{theme}} .tabs .tab-item.active .icon-box {\n  filter: brightness(0) saturate(100%) opacity(0.95) !important;\n}\n{{theme}} .down,\n{{theme}} .down > i {\n  color: #ff9000 !important;\n  border-top-color: #ff9000 !important;\n}\n{{theme}} .el-dialog__header,\n{{theme}} .el-message-box__header,\n{{theme}} .el-drawer__header {\n  background-color: #000000 !important;\n  border-bottom: 1.5px solid #2b2b2b !important;\n}\n{{theme}} .el-dialog__title,\n{{theme}} .el-message-box__title,\n{{theme}} .el-drawer__title,\n{{theme}} .el-drawer__header,\n{{theme}} .el-drawer__header span,\n{{theme}} .el-drawer__header [role=\"heading\"] {\n  color: #ff9000 !important;\n}\n{{theme}} .mcdev-sw-panel {\n  background-color: #141414 !important;\n  border: 1.5px solid #333333 !important;\n  border-radius: 10px !important;\n  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.72) !important;\n}\n{{theme}} .mcdev-sw-option {\n  background-color: #1f1f1f !important;\n  border: 1px solid #2f2f2f !important;\n  border-radius: 6px !important;\n  color: #e6e6e6 !important;\n}\n{{theme}} .mcdev-sw-option:hover {\n  background-color: #292929 !important;\n  border-color: #ff9000 !important;\n  color: #ffffff !important;\n}\n{{theme}} .mcdev-sw-option.is-active {\n  background-color: #ff9000 !important;\n  border-color: #ff9000 !important;\n  color: #000000 !important;\n  font-weight: 800 !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove {\n  color: rgba(0, 0, 0, 0.72) !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove:hover {\n  color: #000000 !important;\n  background: rgba(0, 0, 0, 0.16) !important;\n}\n{{theme}} .popup-header {\n  background-color: #000000 !important;\n  border-bottom: 1.5px solid #2b2b2b !important;\n}\n{{theme}} .popup-title {\n  color: #ff9000 !important;\n}\n{{theme}} .theme-card {\n  background-color: #1b1b1b !important;\n  border-color: #303030 !important;\n  border-radius: 8px !important;\n  color: #f0f0f0 !important;\n}\n{{theme}} .theme-card.is-selected {\n  background-color: #261b0c !important;\n  border-color: #ff9000 !important;\n  box-shadow: 0 0 0 1px #ff9000 !important;\n}\n{{theme}} .theme-card.is-selected .theme-check {\n  background-color: transparent !important;\n  color: #ff9000 !important;\n}\n/* 标题类与重点核心数据统一亮显招牌琥珀橙 #FF9000 */\n{{theme}} .navbar .title,\n{{theme}} .navbar .logo-title,\n{{theme}} .navbar > div:not(.right-menu) > span,\n{{theme}} .news_header,\n{{theme}} .news_header span,\n{{theme}} .guides_header,\n{{theme}} .guides_header span,\n{{theme}} .datas .datas-header,\n{{theme}} .datas .datas-header span,\n{{theme}} .release-header,\n{{theme}} .release-header span,\n{{theme}} .work_header,\n{{theme}} .work_header span,\n{{theme}} .el-card__header,\n{{theme}} .page-title,\n{{theme}} .section-title,\n{{theme}} .mcdev-sw-title,\n{{theme}} .popup-title,\n{{theme}} h1,\n{{theme}} h2,\n{{theme}} h3,\n{{theme}} .el-dialog__title,\n{{theme}} .el-message-box__title,\n{{theme}} .el-drawer__title {\n  color: #ff9000 !important;\n}\n{{theme}} .datas .datas-number {\n  color: #ff9914 !important;\n}\n{{theme}} .el-table th.el-table__cell,\n{{theme}} .el-table thead th,\n{{theme}} .el-table thead th .cell {\n  color: #ffa31a !important;\n}\n{{theme}} .more-analysis {\n  color: #ffb74d !important;\n}\n{{theme}} .more-analysis:hover {\n  color: #ff9000 !important;\n}"},{"schemaVersion":1,"id":"spring-festival","name":"贺新春","shortName":"贺新春","version":"1.0.0","author":"MCDevTheme Official","description":"故宫典藏红金新年主题：宫墙朱红底绘层叠鎏金海水江崖扇鳞波浪与飘逸长尾流云，配雅致海水流云线稿暖宣纸画布。","scheme":"light","family":"custom","preview":{"header":"#9e1519","sidebar":"#901115","canvas":"#fbf6ec","surface":"#fffdf8","border":"#e6cba0","accent":"#c62828","text":"#4a1714"},"palette":{"primary":"#c62828","primaryHover":"#ab1d1d","primaryActive":"#8c1515","canvas":"#fbf6ec","surface":"#fffdf8","header":"#9e1519","sidebar":"#901115","text":"#421614"},"assets":{"cloudTex":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMjAiIGhlaWdodD0iMjQwIiB2aWV3Qm94PSIwIDAgMjIwIDI0MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnUmVkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM5ZTE0MTgiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiM4YjBmMTMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjOWUxNDE4Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJnb2xkTGluZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmMGI4Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTIlIiBzdG9wLWNvbG9yPSIjZjJjNDVlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q0OTQzMiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iY2xvdWRGaWxsIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmVhOWUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZTNhODNlIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGcgaWQ9IndhdmVGYW4iIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNnb2xkTGluZSkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+CiAgICAgIDxjaXJjbGUgcj0iMzYuOCIgZmlsbD0iIzhlMTAxNSIgc3Ryb2tlLXdpZHRoPSIxLjI1IiBzdHJva2Utb3BhY2l0eT0iMC43OCIvPgogICAgICA8Y2lyY2xlIHI9IjMwLjgiIHN0cm9rZS13aWR0aD0iMS4wIiBzdHJva2Utb3BhY2l0eT0iMC42MiIvPgogICAgICA8Y2lyY2xlIHI9IjI0LjgiIHN0cm9rZS13aWR0aD0iMC45NSIgc3Ryb2tlLW9wYWNpdHk9IjAuNTQiLz4KICAgICAgPGNpcmNsZSByPSIxOC44IiBzdHJva2Utd2lkdGg9IjAuOSIgc3Ryb2tlLW9wYWNpdHk9IjAuNDgiLz4KICAgICAgPGNpcmNsZSByPSIxMi44IiBzdHJva2Utd2lkdGg9IjAuODUiIHN0cm9rZS1vcGFjaXR5PSIwLjQyIi8+CiAgICAgIDxjaXJjbGUgcj0iNi44IiAgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1vcGFjaXR5PSIwLjM4Ii8+CiAgICA8L2c+CiAgICA8ZyBpZD0iZmxvd0Nsb3VkIiBmaWxsPSJub25lIiBzdHJva2U9InVybCgjZ29sZExpbmUpIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogICAgICA8cGF0aCBkPSJNLTQwLDEwIEMtMjQsMTAgLTE3LDMgLTExLC0yIEMtNSwtOCA2LC0xMSAxNSwtNiBDMjEsLTEyIDMzLC0xMCAzOCwtMyBDNDUsLTUgNTMsLTEgNTMsNSBDNTMsMTEgNDYsMTQgMzksMTIgQzMzLDE2IDIzLDE2IDE3LDEyIEMxMCwxNSAwLDE1IC02LDExIEMtMTYsMTMgLTI3LDEyIC00MCwxMCBaIiBmaWxsPSJ1cmwoI2Nsb3VkRmlsbCkiIGZpbGwtb3BhY2l0eT0iMC4yIiBzdHJva2Utd2lkdGg9IjEuMyIgc3Ryb2tlLW9wYWNpdHk9IjAuOSIvPgogICAgICA8cGF0aCBkPSJNLTYsNCBDLTIsLTEgNiwtMyAxMiwwIEMxNywtNSAyNywtNSAzMywwIEMzOSwtMSA0NSwyIDQ1LDYiIHN0cm9rZS13aWR0aD0iMC45IiBzdHJva2Utb3BhY2l0eT0iMC43NCIvPgogICAgICA8cGF0aCBkPSJNNTMsNiBDNjMsNyA3MSwzIDc4LDUgTS0zNCwxNCBDLTIyLDE0IC0xNCwxMyAtOCwxMiIgc3Ryb2tlLXdpZHRoPSIwLjkiIHN0cm9rZS1vcGFjaXR5PSIwLjY1Ii8+CiAgICAgIDxwYXRoIGQ9Ik0tMTIsNyBDLTE0LDcgLTE1LDUgLTEzLDQgQy0xMS41LDMgLTEwLDQuNSAtMTEsNiBNMzIsOCBDMzQuNSw4IDM1LjUsNiAzMy44LDQuNiBDMzIuMiwzLjQgMzAuMiw0LjggMzEuMiw2LjYiIHN0cm9rZS13aWR0aD0iMC45IiBzdHJva2Utb3BhY2l0eT0iMC44NCIvPgogICAgPC9nPgogIDwvZGVmcz4KICA8cmVjdCB3aWR0aD0iMjIwIiBoZWlnaHQ9IjI0MCIgZmlsbD0idXJsKCNiZ1JlZCkiLz4KICA8ZyBvcGFjaXR5PSIwLjg0Ij48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIwIiB5PSIxNDYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSI3My4zMyIgeT0iMTQ2Ii8+PHVzZSBocmVmPSIjd2F2ZUZhbiIgeD0iMTQ2LjY3IiB5PSIxNDYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIyMjAiIHk9IjE0NiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9Ii0zNi42NyIgeT0iMTc2Ii8+PHVzZSBocmVmPSIjd2F2ZUZhbiIgeD0iMzYuNjciIHk9IjE3NiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9IjExMCIgeT0iMTc2Ii8+PHVzZSBocmVmPSIjd2F2ZUZhbiIgeD0iMTgzLjMzIiB5PSIxNzYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIyNTYuNjciIHk9IjE3NiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9IjAiIHk9IjIwNiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9IjczLjMzIiB5PSIyMDYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIxNDYuNjciIHk9IjIwNiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9IjIyMCIgeT0iMjA2Ii8+PHVzZSBocmVmPSIjd2F2ZUZhbiIgeD0iLTM2LjY3IiB5PSIyMzYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIzNi42NyIgeT0iMjM2Ii8+PHVzZSBocmVmPSIjd2F2ZUZhbiIgeD0iMTEwIiB5PSIyMzYiLz48dXNlIGhyZWY9IiN3YXZlRmFuIiB4PSIxODMuMzMiIHk9IjIzNiIvPjx1c2UgaHJlZj0iI3dhdmVGYW4iIHg9IjI1Ni42NyIgeT0iMjM2Ii8+PC9nPgogIDx1c2UgaHJlZj0iI2Zsb3dDbG91ZCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTYsNDIpIHNjYWxlKDAuODgpIi8+CiAgPHVzZSBocmVmPSIjZmxvd0Nsb3VkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzQsODgpIHNjYWxlKC0wLjgyLDAuODIpIi8+CiAgPHVzZSBocmVmPSIjZmxvd0Nsb3VkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYsNDIpIHNjYWxlKDAuODgpIi8+CiAgPHVzZSBocmVmPSIjZmxvd0Nsb3VkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNDYsODgpIHNjYWxlKC0wLjgyLDAuODIpIi8+CiAgPGNpcmNsZSBjeD0iMTUyIiBjeT0iMjgiIHI9IjIuMCIgZmlsbD0iI2ZmZWNhOCIgZmlsbC1vcGFjaXR5PSIwLjc1Ii8+CiAgPGNpcmNsZSBjeD0iMjQiIGN5PSI4OCIgcj0iMS41IiBmaWxsPSIjZmZlY2E4IiBmaWxsLW9wYWNpdHk9IjAuNjUiLz4KICA8Y2lyY2xlIGN4PSIxMTAiIGN5PSIxMDgiIHI9IjEuNyIgZmlsbD0iI2ZmZWNhOCIgZmlsbC1vcGFjaXR5PSIwLjciLz4KICA8Y2lyY2xlIGN4PSIxOTYiIGN5PSI0MCIgcj0iMS40IiBmaWxsPSIjZmZlY2E4IiBmaWxsLW9wYWNpdHk9IjAuNiIvPgo8L3N2Zz4=","headerTex":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMjAiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCAyMjAgNjQiPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJoUmVkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNhNTE3MWMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjOGMxMDE0Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJoR29sZCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmMGI4Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTUlIiBzdG9wLWNvbG9yPSIjZjJjNDVlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q0OTQzMiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxnIGlkPSJoV2F2ZSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2hHb2xkKSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICAgICAgPGNpcmNsZSByPSIzNi44IiBmaWxsPSIjOTIxMjE2IiBzdHJva2Utd2lkdGg9IjEuMiIgc3Ryb2tlLW9wYWNpdHk9IjAuNzQiLz4KICAgICAgPGNpcmNsZSByPSIzMC41IiBzdHJva2Utd2lkdGg9IjAuOTUiIHN0cm9rZS1vcGFjaXR5PSIwLjU4Ii8+CiAgICAgIDxjaXJjbGUgcj0iMjQuMiIgc3Ryb2tlLXdpZHRoPSIwLjkiIHN0cm9rZS1vcGFjaXR5PSIwLjUiLz4KICAgICAgPGNpcmNsZSByPSIxOC4wIiBzdHJva2Utd2lkdGg9IjAuODUiIHN0cm9rZS1vcGFjaXR5PSIwLjQ0Ii8+CiAgICAgIDxjaXJjbGUgcj0iMTEuOCIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1vcGFjaXR5PSIwLjM4Ii8+CiAgICA8L2c+CiAgICA8ZyBpZD0iaENsb3VkIiBmaWxsPSJub25lIiBzdHJva2U9InVybCgjaEdvbGQpIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogICAgICA8cGF0aCBkPSJNLTM0LDggQy0yMCw4IC0xNCwyIC05LC0yIEMtNCwtNyA1LC05IDEzLC01IEMxOCwtMTAgMjksLTggMzMsLTIgQzM5LC00IDQ2LDAgNDYsNSBDNDYsMTAgNDAsMTIgMzQsMTAgQzI4LDEzIDIwLDEzIDE0LDEwIEM5LDEyIDAsMTIgLTUsOSBDLTE0LDExIC0yMywxMCAtMzQsOCBaIiBmaWxsPSIjZmZlNjk0IiBmaWxsLW9wYWNpdHk9IjAuMTYiIHN0cm9rZS13aWR0aD0iMS4yIiBzdHJva2Utb3BhY2l0eT0iMC44NiIvPgogICAgICA8cGF0aCBkPSJNLTQsMyBDMCwtMSA2LC0yIDExLDAgQzE2LC00IDI0LC00IDI5LDAgTTQ2LDUgQzU1LDYgNjIsMyA2OCw0IiBzdHJva2Utd2lkdGg9IjAuODUiIHN0cm9rZS1vcGFjaXR5PSIwLjY4Ii8+CiAgICA8L2c+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyMjAiIGhlaWdodD0iNjQiIGZpbGw9InVybCgjaFJlZCkiLz4KICA8ZyBvcGFjaXR5PSIwLjc4Ij48dXNlIGhyZWY9IiNoV2F2ZSIgeD0iLTczLjMzIiB5PSI2MiIvPjx1c2UgaHJlZj0iI2hXYXZlIiB4PSItMzYuNjciIHk9Ijc4Ii8+PHVzZSBocmVmPSIjaFdhdmUiIHg9IjAiIHk9IjYyIi8+PHVzZSBocmVmPSIjaFdhdmUiIHg9IjM2LjY3IiB5PSI3OCIvPjx1c2UgaHJlZj0iI2hXYXZlIiB4PSI3My4zMyIgeT0iNjIiLz48dXNlIGhyZWY9IiNoV2F2ZSIgeD0iMTEwIiB5PSI3OCIvPjx1c2UgaHJlZj0iI2hXYXZlIiB4PSIxNDYuNjciIHk9IjYyIi8+PHVzZSBocmVmPSIjaFdhdmUiIHg9IjE4My4zMyIgeT0iNzgiLz48dXNlIGhyZWY9IiNoV2F2ZSIgeD0iMjIwIiB5PSI2MiIvPjx1c2UgaHJlZj0iI2hXYXZlIiB4PSIyNTYuNjciIHk9Ijc4Ii8+PHVzZSBocmVmPSIjaFdhdmUiIHg9IjI5My4zMyIgeT0iNjIiLz48dXNlIGhyZWY9IiNoV2F2ZSIgeD0iMzMwIiB5PSI3OCIvPjwvZz4KICA8dXNlIGhyZWY9IiNoQ2xvdWQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0LDIyKSBzY2FsZSgwLjc2KSIvPgogIDx1c2UgaHJlZj0iI2hDbG91ZCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTcyLDIwKSBzY2FsZSgtMC43LDAuNykiLz4KICA8Y2lyY2xlIGN4PSIxMTQiIGN5PSIxNCIgcj0iMS41IiBmaWxsPSIjZmZlY2E4IiBmaWxsLW9wYWNpdHk9IjAuNjgiLz4KICA8Y2lyY2xlIGN4PSIyMDQiIGN5PSIxMiIgcj0iMS4zIiBmaWxsPSIjZmZlY2E4IiBmaWxsLW9wYWNpdHk9IjAuNjIiLz4KPC9zdmc+","canvasCloudTex":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMjAiIGhlaWdodD0iMjIwIiB2aWV3Qm94PSIwIDAgMjIwIDIyMCI+CiAgPGRlZnM+CiAgICA8ZyBpZD0iY1dhdmUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2M0OGEzNCI+CiAgICAgIDxjaXJjbGUgcj0iMzYuOCIgZmlsbD0iI2ZiZjZlYyIgc3Ryb2tlLXdpZHRoPSIxLjAiLz4KICAgICAgPGNpcmNsZSByPSIyOSIgc3Ryb2tlLXdpZHRoPSIwLjgiLz4KICAgICAgPGNpcmNsZSByPSIyMSIgc3Ryb2tlLXdpZHRoPSIwLjc1Ii8+CiAgICAgIDxjaXJjbGUgcj0iMTMiIHN0cm9rZS13aWR0aD0iMC43Ii8+CiAgICA8L2c+CiAgICA8ZyBpZD0iY0Nsb3VkIiBmaWxsPSJub25lIiBzdHJva2U9IiNjNDhhMzQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+CiAgICAgIDxwYXRoIGQ9Ik0tMzQsOCBDLTIwLDggLTE0LDIgLTksLTIgQy00LC03IDUsLTkgMTMsLTUgQzE4LC0xMCAyOSwtOCAzMywtMiBDMzksLTQgNDYsMCA0Niw1IEM0NiwxMCA0MCwxMiAzNCwxMCBDMjgsMTMgMjAsMTMgMTQsMTAgQzksMTIgMCwxMiAtNSw5IEMtMTQsMTEgLTIzLDEwIC0zNCw4IFoiIHN0cm9rZS13aWR0aD0iMS4wNSIvPgogICAgPC9nPgogIDwvZGVmcz4KICA8ZyBvcGFjaXR5PSIwLjA3NSI+CiAgICA8dXNlIGhyZWY9IiNjV2F2ZSIgeD0iMCIgeT0iMTU4Ii8+PHVzZSBocmVmPSIjY1dhdmUiIHg9IjczLjMzIiB5PSIxNTgiLz48dXNlIGhyZWY9IiNjV2F2ZSIgeD0iMTQ2LjY3IiB5PSIxNTgiLz48dXNlIGhyZWY9IiNjV2F2ZSIgeD0iMjIwIiB5PSIxNTgiLz48dXNlIGhyZWY9IiNjV2F2ZSIgeD0iLTM2LjY3IiB5PSIxODgiLz48dXNlIGhyZWY9IiNjV2F2ZSIgeD0iMzYuNjciIHk9IjE4OCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIxMTAiIHk9IjE4OCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIxODMuMzMiIHk9IjE4OCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIyNTYuNjciIHk9IjE4OCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIwIiB5PSIyMTgiLz48dXNlIGhyZWY9IiNjV2F2ZSIgeD0iNzMuMzMiIHk9IjIxOCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIxNDYuNjciIHk9IjIxOCIvPjx1c2UgaHJlZj0iI2NXYXZlIiB4PSIyMjAiIHk9IjIxOCIvPgogICAgPHVzZSBocmVmPSIjY0Nsb3VkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2NCw1OCkgc2NhbGUoMC44NCkiLz4KICAgIDx1c2UgaHJlZj0iI2NDbG91ZCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTcwLDk2KSBzY2FsZSgtMC43NiwwLjc2KSIvPgogIDwvZz4KPC9zdmc+"},"tokens":{"--mcdev-bg-canvas":"#fbf6ec","--mcdev-bg-canvas-image":"var(--mcdev-asset-canvasCloudTex)","--mcdev-bg-sidebar":"#901115","--mcdev-bg-sidebar-image":"var(--mcdev-asset-cloudTex)","--mcdev-bg-header":"#9e1519","--mcdev-bg-header-image":"var(--mcdev-asset-headerTex)","--mcdev-bg-surface":"#fffdf8","--mcdev-bg-surface-image":"none","--mcdev-bg-surface-alt":"#faf0df","--mcdev-bg-surface-hover":"#f5e5cb","--mcdev-bg-surface-sunken":"#f7edd9","--mcdev-bg-surface-deep":"#eedcc0","--mcdev-bg-overlay":"rgba(64, 12, 12, 0.42)","--mcdev-loading-bg":"rgba(251, 245, 234, 0.84)","--mcdev-header-text":"#fff4d4","--mcdev-header-text-muted":"#f5d393","--mcdev-header-shadow":"0 2px 10px rgba(130, 18, 22, 0.22)","--mcdev-text-primary":"#421614","--mcdev-text-secondary":"#6b2f26","--mcdev-text-muted":"#8c5446","--mcdev-text-disabled":"#a47a6c","--mcdev-text-on-primary":"#fff8e1","--mcdev-text-on-secondary":"#5c1f1a","--mcdev-border-strong":"#c89652","--mcdev-border-subtle":"#e7cfa5","--mcdev-border-hairline":"#f0dfc0","--mcdev-border-width":"1px","--mcdev-card-border-width":"1px","--mcdev-focus-ring":"rgba(198, 40, 40, 0.28)","--mcdev-sort-caret":"#be8c54","--mcdev-primary":"#c62828","--mcdev-primary-hover":"#ae1e1e","--mcdev-primary-active":"#8f1515","--mcdev-primary-shadow":"transparent","--mcdev-primary-tint":"#d93636","--mcdev-primary-soft":"#fce8e4","--mcdev-link":"#b82222","--mcdev-link-hover":"#8c1515","--mcdev-accent-shadow":"rgba(198, 40, 40, 0.18)","--mcdev-secondary-bg":"#f8ecd7","--mcdev-secondary-hover":"#f1dfb9","--mcdev-secondary-active":"#e6ce9e","--mcdev-secondary-shadow":"transparent","--mcdev-secondary-border":"#d9b377","--mcdev-disabled-bg":"#f0e5d4","--mcdev-disabled-border":"#dfd0b6","--mcdev-disabled-text":"#9e7c6d","--mcdev-disabled-shadow":"none","--mcdev-danger":"#b71c1c","--mcdev-danger-hover":"#961515","--mcdev-danger-active":"#781010","--mcdev-danger-shadow":"transparent","--mcdev-danger-text":"#b71c1c","--mcdev-warning":"#c77d14","--mcdev-warning-text":"#9c5e08","--mcdev-info":"#b87924","--mcdev-info-text":"#8f5910","--mcdev-success-text":"#b82222","--mcdev-input-bg":"#fffdf9","--mcdev-input-hover-bg":"#fffaf0","--mcdev-input-border":"#dfc292","--mcdev-input-hover-border":"#c9954c","--mcdev-input-focus-border":"#c62828","--mcdev-input-shadow":"none","--mcdev-input-hover-shadow":"none","--mcdev-input-focus-shadow":"0 0 0 3px rgba(198, 40, 40, 0.14)","--mcdev-placeholder":"#aa8070","--mcdev-select-bg":"#fffdf9","--mcdev-select-hover-bg":"#fcf2e0","--mcdev-select-focus-bg":"#fffdf9","--mcdev-select-text":"#421614","--mcdev-select-placeholder":"#aa8070","--mcdev-select-caret":"#9c5e18","--mcdev-select-border":"#dfc292","--mcdev-select-shadow":"none","--mcdev-select-hover-shadow":"none","--mcdev-select-focus-shadow":"0 0 0 3px rgba(198, 40, 40, 0.14)","--mcdev-select-pad-bottom":"0px","--mcdev-nav-item-bg":"transparent","--mcdev-nav-item-hover":"rgba(255, 224, 150, 0.14)","--mcdev-nav-item-active-bg":"#b71c1c","--mcdev-nav-item-active-border":"#f0c368","--mcdev-nav-item-active-text":"#fff4cf","--mcdev-nav-indicator":"#c62828","--mcdev-switch-off-bg":"#d8be9a","--mcdev-tab-bg":"#f5e6cc","--mcdev-tab-hover-bg":"#edd7b1","--mcdev-tab-active-bg":"#c62828","--mcdev-tab-active-text":"#fff7df","--mcdev-tab-active-indicator":"#c62828","--mcdev-table-header-bg":"#f8ecd7","--mcdev-table-header-image":"none","--mcdev-table-row-bg":"#fffdf8","--mcdev-table-row-alt-bg":"#fdf7ec","--mcdev-table-row-hover-bg":"#fae9d2","--mcdev-table-border":"#eed8b4","--mcdev-radius-sm":"6px","--mcdev-radius-md":"10px","--mcdev-radius-lg":"14px","--mcdev-specular-top":"transparent","--mcdev-specular-bottom":"transparent","--mcdev-card-shadow":"0 4px 14px rgba(138, 42, 24, 0.08)","--mcdev-dialog-shadow":"0 18px 42px rgba(84, 16, 16, 0.24)","--mcdev-btn-bottom-pad":"0px","--mcdev-btn-press-pad":"0px","--mcdev-btn-primary-shadow":"0 2px 6px rgba(198, 40, 40, 0.24)","--mcdev-btn-primary-hover-shadow":"0 4px 10px rgba(174, 30, 30, 0.3)","--mcdev-btn-primary-active-shadow":"inset 0 1px 3px rgba(64, 8, 8, 0.3)","--mcdev-btn-secondary-shadow":"none","--mcdev-btn-secondary-hover-shadow":"none","--mcdev-btn-secondary-active-shadow":"none","--mcdev-btn-danger-shadow":"none","--mcdev-btn-danger-hover-shadow":"none","--mcdev-btn-danger-active-shadow":"none","--mcdev-btn-neutral-shadow":"none","--mcdev-btn-neutral-hover-shadow":"none","--mcdev-scroll-track":"#f4e6ce","--mcdev-scroll-thumb":"#d6a45c","--mcdev-scroll-thumb-hover":"#ba8338","--mc-core-off-black":"#fffdf8","--mc-core-rich-black":"#421614","--mc-core-grey-6":"#fffdf8","--mc-core-grey-5":"#fbf5ea","--mc-core-grey-4":"#e7cfa5","--mc-core-grey-3":"#8c5446","--mc-core-grey-2":"#6b2f26","--mc-core-grey-1":"#421614","--mc-default-focus":"#c62828","--mcdev-font-sans":"\"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif","--mcdev-font-heading":"\"Noto Serif SC\", \"Songti SC\", \"Noto Sans SC\", \"Microsoft YaHei UI\", serif"},"extraCss":"/* 贺新春（方案 A）：故宫典藏海水江崖鎏金扇鳞 × 飘逸长尾流云，配雅致暖宣纸画布 */\n{{theme}} body,\n{{theme}} #app,\n{{theme}} .app-wrapper,\n{{theme}} .main-container {\n  background-size: 220px 220px !important;\n  background-repeat: repeat !important;\n}\n{{theme}} .navbar,\n{{theme}} .sidebar-logo-container {\n  background-color: #9e1519 !important;\n  background-image: var(--mcdev-asset-headerTex) !important;\n  background-size: 220px 64px !important;\n  background-repeat: repeat-x !important;\n  border-bottom: 2px solid #ecc05e !important;\n}\n{{theme}} .sidebar-logo-container {\n  background-position: 0 0 !important;\n}\n{{theme}} .navbar {\n  background-position: -240px 0 !important;\n}\n{{theme}} .navbar .title,\n{{theme}} .navbar .logo-title,\n{{theme}} .navbar .right-menu .user-name,\n{{theme}} .navbar .right-menu .avatar-wrapper span,\n{{theme}} .navbar > div > span {\n  color: #fff5d8 !important;\n  text-shadow: 0 1px 4px rgba(64, 4, 6, 0.92), 0 0 8px rgba(84, 8, 10, 0.65) !important;\n}\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-panel * {\n  text-shadow: none !important;\n}\n{{theme}} #app .sidebar-container {\n  background-color: #901115 !important;\n  background-image: var(--mcdev-asset-cloudTex) !important;\n  background-size: 220px 240px !important;\n  background-repeat: repeat !important;\n}\n{{theme}} #app .sidebar-container > .el-scrollbar {\n  border-right: 1.5px solid #dfa84c !important;\n}\n{{theme}} .sidebar-container .menu .source .sources {\n  padding: 8px 0 !important;\n  border-bottom: 1px solid rgba(250, 218, 136, 0.26) !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-child {\n  width: calc(100% - 22px) !important;\n  margin: 4px 11px !important;\n  padding: 0 14px !important;\n  height: 39px !important;\n  min-height: 39px !important;\n  border-radius: 10px !important;\n  background: rgba(96, 8, 12, 0.56) !important;\n  backdrop-filter: blur(2px) !important;\n  color: #fff4d2 !important;\n  border: 1px solid rgba(246, 208, 114, 0.24) !important;\n  font-weight: 600 !important;\n  text-shadow: 0 1px 3px rgba(56, 4, 6, 0.88) !important;\n}\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab:hover,\n{{theme}} .sidebar-container .source-child:hover {\n  background: rgba(132, 14, 18, 0.78) !important;\n  border-color: rgba(248, 214, 126, 0.62) !important;\n  color: #ffffff !important;\n}\n{{theme}} .sidebar-container .child-item.active .MC_Tabs_tablist_tab,\n{{theme}} .sidebar-container .source-item.active > .child .child-item.active .source-child,\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab[aria-selected=\"true\"],\n{{theme}} .sidebar-container .MC_Tabs_tablist_tab.active {\n  background: linear-gradient(95deg, rgba(190, 22, 26, 0.96) 0%, rgba(136, 14, 18, 0.94) 100%) !important;\n  color: #ffefc0 !important;\n  font-weight: 700 !important;\n  border: 1px solid #f4ca6c !important;\n  box-shadow: inset 3px 0 0 #ffe08a, 0 3px 10px rgba(56, 4, 6, 0.36) !important;\n}\n{{theme}} .navbar .right-menu .menu-button,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger {\n  background: rgba(96, 8, 12, 0.66) !important;\n  color: #fff6dc !important;\n  border: 1px solid rgba(246, 208, 114, 0.74) !important;\n  border-radius: 999px !important;\n  box-shadow: none !important;\n}\n{{theme}} .navbar .right-menu .menu-button:hover,\n{{theme}} #mcdev-oreui-switcher .mcdev-sw-trigger:hover {\n  background: rgba(136, 14, 18, 0.86) !important;\n  border-color: #f9dc90 !important;\n  color: #ffffff !important;\n}\n{{theme}} .navbar .icon_problem,\n{{theme}} .navbar .icon_mail,\n{{theme}} .navbar .icon_logout,\n{{theme}} .navbar .icon_tab_menu,\n{{theme}} .navbar .icon_tab_more {\n  filter: brightness(0) saturate(100%) invert(93%) sepia(24%) saturate(750%) hue-rotate(344deg) brightness(104%) contrast(98%) !important;\n}\n{{theme}} .navbar .menu-button:hover .icon_problem,\n{{theme}} .navbar .menu-button:hover .icon_mail,\n{{theme}} .navbar .logout:hover .icon_logout {\n  filter: brightness(0) invert(1) opacity(0.98) !important;\n}\n{{theme}} .el-pager li.active,\n{{theme}} .el-pagination.is-background .el-pager li:not(.disabled).active {\n  background-color: #c62828 !important;\n  border-color: #c62828 !important;\n  color: #fff8e1 !important;\n  box-shadow: none !important;\n}\n{{theme}} .el-pager li:not(.active):hover,\n{{theme}} .el-pagination .btn-prev:not(:disabled):hover,\n{{theme}} .el-pagination .btn-next:not(:disabled):hover {\n  border-color: #c62828 !important;\n  color: #c62828 !important;\n}\n{{theme}} .navbar .right-menu .logout {\n  background: rgba(96, 8, 12, 0.58) !important;\n  color: #fff0c8 !important;\n  border: 1px solid rgba(246, 208, 114, 0.48) !important;\n  border-radius: 999px !important;\n}\n{{theme}} .navbar .right-menu .logout:hover {\n  background-color: rgba(136, 14, 18, 0.86) !important;\n  border-color: #f9dc90 !important;\n  color: #ffffff !important;\n}\n{{theme}} .navbar .right-menu .img-border {\n  border-color: #f2c66d !important;\n  border-radius: 50% !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile,\n{{theme}} .tabs .tab-box .tab-item:not(.nav):not(.transparent) {\n  border-radius: 12px !important;\n  background-color: #f6e7cc !important;\n  border: 1px solid #dfc08a !important;\n  color: #6b2b22 !important;\n  box-shadow: none !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) {\n  background: #c62828 !important;\n  color: #fff6db !important;\n  border: 1px solid #e6b450 !important;\n  box-shadow: 0 2px 8px rgba(198, 40, 40, 0.24) !important;\n}\n{{theme}} .tabs .tab-box .MC_linkListC_tile.active *,\n{{theme}} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * {\n  color: #fff6db !important;\n}\n{{theme}} .icon_pe_selected,\n{{theme}} .icon_pc_selected,\n{{theme}} .icon_international_selected,\n{{theme}} .tabs .tab-item.active .icon-box {\n  filter: brightness(0) invert(1) opacity(0.96) !important;\n}\n{{theme}} .el-dialog__header,\n{{theme}} .el-message-box__header,\n{{theme}} .el-drawer__header {\n  background-color: #9e1519 !important;\n  background-image: var(--mcdev-asset-headerTex) !important;\n  background-size: 220px 64px !important;\n  background-repeat: repeat-x !important;\n  border-bottom: 2px solid #ecc05e !important;\n}\n{{theme}} .el-dialog__title,\n{{theme}} .el-message-box__title,\n{{theme}} .el-drawer__title,\n{{theme}} .el-drawer__header,\n{{theme}} .el-drawer__header span,\n{{theme}} .el-drawer__header [role=\"heading\"] {\n  color: #fff4d4 !important;\n  text-shadow: 0 1px 3px rgba(64, 4, 6, 0.85) !important;\n}\n{{theme}} .el-dialog__headerbtn .el-icon-close,\n{{theme}} .el-drawer__close-btn .el-icon-close {\n  color: #fce2a6 !important;\n}\n{{theme}} .down,\n{{theme}} .down > i {\n  color: #b82222 !important;\n  border-top-color: #b82222 !important;\n}\n{{theme}} .mcdev-sw-panel {\n  background-color: #fffdf8 !important;\n  border: 1.5px solid #d9b16e !important;\n  border-radius: 14px !important;\n  box-shadow: 0 16px 36px rgba(112, 20, 20, 0.2) !important;\n}\n{{theme}} .mcdev-sw-option {\n  background-color: #faf0df !important;\n  border: 1px solid #e7cfa5 !important;\n  border-radius: 10px !important;\n  color: #4d1c18 !important;\n}\n{{theme}} .mcdev-sw-option:hover {\n  background-color: #f3e0c0 !important;\n  border-color: #cf9c4f !important;\n}\n{{theme}} .mcdev-sw-option.is-active {\n  background-color: #c62828 !important;\n  border-color: #e6b450 !important;\n  color: #fff8e1 !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove,\n{{theme}} .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle {\n  color: rgba(255, 248, 225, 0.9) !important;\n}\n{{theme}} .mcdev-sw-option.is-active + .mcdev-sw-remove:hover,\n{{theme}} .mcdev-sw-option.is-active ~ .mcdev-sw-desc-toggle:hover {\n  color: #ffffff !important;\n  background: rgba(0, 0, 0, 0.24) !important;\n}\n{{theme}} .popup-header {\n  background-color: #9e1519 !important;\n  background-image: var(--mcdev-asset-headerTex) !important;\n  background-size: 220px 64px !important;\n  border-bottom: 2px solid #ecc05e !important;\n}\n{{theme}} .theme-card {\n  background-color: #fffdf8 !important;\n  border-color: #e7cfa5 !important;\n  border-radius: 12px !important;\n}\n{{theme}} .theme-card.is-selected {\n  background-color: #fcebe6 !important;\n  border-color: #c62828 !important;\n  box-shadow: 0 2px 8px rgba(198, 40, 40, 0.16) !important;\n}"}]
  };
  /* 全局共享的主题注册表、Theme Pack SDK v1 校验/编译引擎与配置管理。 */
(function initMcDevThemes(globalScope) {
  'use strict';

  const STORAGE_KEY = 'mcdev_oreui_settings_v2';
  const LOCAL_CACHE_KEY = 'mcdev_oreui_theme_cache_v2';
  const PACKS_STORAGE_KEY = 'mcdev_theme_packs_v1';
  const PACKS_CACHE_KEY = 'mcdev_theme_packs_cache_v1';
  const PACK_STYLE_ID = 'mcdev-dynamic-packs-style';
  const MAX_PACK_BYTES = 512 * 1024;

  const CORE_THEME_IDS = ['original', 'oreui', 'snow', 'cool-dark'];
  const BUILTIN_PACK_IDS = [
    'warm-wood',
    'industrial-slate',
    'yolk-cookie',
    'amber-cinema',
    'spring-festival'
  ];
  const REMOVABLE_BUILTIN_IDS = ['oreui', 'snow', 'cool-dark', ...BUILTIN_PACK_IDS];

  const DEFAULT_CUSTOM_COLORS = {
    snow: '#4a90e2',
    'cool-dark': '#0078d4'
  };

  const PRESET_COLORS = {
    snow: ['#4a90e2', '#1f7a3f', '#7c5dfa', '#e05d87', '#d97706', '#475569'],
    'cool-dark': ['#0078d4', '#2ea043', '#8b5cf6', '#e11d48', '#f59e0b', '#06b6d4']
  };

  const CUSTOM_COLOR_VAR_KEYS = [
    '--mcdev-primary',
    '--mcdev-primary-hover',
    '--mcdev-primary-active',
    '--mcdev-primary-tint',
    '--mcdev-primary-soft',
    '--mcdev-text-on-primary',
    '--mcdev-link',
    '--mcdev-link-hover',
    '--mcdev-success-text',
    '--mcdev-info',
    '--mcdev-info-text',
    '--mcdev-nav-indicator',
    '--mcdev-nav-item-active-bg',
    '--mcdev-nav-item-active-border',
    '--mcdev-nav-item-active-text',
    '--mcdev-tab-active-text',
    '--mcdev-tab-active-indicator',
    '--mcdev-table-row-hover-bg',
    '--mcdev-focus-ring',
    '--mcdev-input-focus-border',
    '--mcdev-input-focus-shadow',
    '--mcdev-select-focus-shadow',
    '--mcdev-accent-shadow',
    '--mcdev-btn-primary-shadow',
    '--mcdev-btn-primary-hover-shadow',
    '--mc-core-green-5',
    '--mc-core-green-6',
    '--mc-core-green-3',
    '--mc-core-green-2',
    '--mc-default-focus'
  ];

  const CORE_THEMES = {
    original: {
      id: 'original',
      name: '原皮',
      shortName: '原皮',
      version: '1.0.0',
      description: '保持网易我的世界开发者内容管理平台原生界面不变，仅保留顶栏快捷主题切换入口。',
      scheme: 'light',
      family: 'original',
      isNative: true,
      customizable: false,
      removable: false,
      isBuiltinPack: false,
      preview: {
        header: '#ffffff',
        sidebar: '#2c3037',
        canvas: '#f0f2f5',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#dcdfe6',
        accent: '#67c23a',
        text: '#303133'
      }
    },
    snow: {
      id: 'snow',
      name: '简约浅白',
      shortName: '简约浅白',
      version: '1.0.0',
      description: '清爽通透的大圆角悬浮白卡与冷雾画布，默认清透淡蓝强调色，支持通过专业调色板自由换色。',
      scheme: 'light',
      family: 'minimal',
      customizable: true,
      removable: true,
      isBuiltinPack: false,
      defaultAccent: DEFAULT_CUSTOM_COLORS.snow,
      preview: {
        header: '#ffffff',
        sidebar: '#ffffff',
        canvas: '#eef2f7',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#d3dce8',
        accent: DEFAULT_CUSTOM_COLORS.snow,
        text: '#16202e'
      }
    },
    'cool-dark': {
      id: 'cool-dark',
      name: '极客暗黑',
      shortName: '极客暗黑',
      version: '1.0.0',
      description: '参考 VS Code Dark Modern 的中性炭黑护眼层级（零偏蓝），默认科技蓝，支持专业调色板自由换色。',
      scheme: 'dark',
      family: 'minimal',
      customizable: true,
      removable: true,
      isBuiltinPack: false,
      defaultAccent: DEFAULT_CUSTOM_COLORS['cool-dark'],
      preview: {
        header: '#252526',
        sidebar: '#252526',
        canvas: '#1f1f1f',
        surface: '#252526',
        card: '#252526',
        border: '#3c3c3c',
        accent: DEFAULT_CUSTOM_COLORS['cool-dark'],
        text: '#e6e6e6'
      }
    },
    oreui: {
      id: 'oreui',
      name: '方块世界',
      shortName: '方块世界',
      version: '1.0.0',
      description: '默认官方风格，严格还原 Minecraft Bedrock OreUI 浅石顶栏、凹凸斜切侧栏、立体底影按键与深岩输入框。',
      scheme: 'dark',
      family: 'oreui',
      customizable: false,
      removable: true,
      isBuiltinPack: false,
      preview: {
        header: '#e6e8eb',
        sidebar: '#313233',
        canvas: '#313233',
        surface: '#48494a',
        card: '#48494a',
        border: '#1e1e1f',
        accent: '#3c8527',
        text: '#ffffff'
      }
    }
  };

  /* 兼容旧版本缓存中的主题键名，平滑迁移到当前主题列表。 */
  const LEGACY_THEME_MAP = {
    'oreui-dark': 'oreui',
    'oreui-light': 'snow',
    'minimal-snow': 'snow',
    'minimal-paper': 'warm-wood',
    'minimal-dark': 'cool-dark',
    'forest-bloom': 'oreui'
  };

  const DEFAULT_PRIVACY = {
    hideIncome: false,
    hideComponent: false,
    hideSensitive: false
  };

  const DEFAULT_SETTINGS = {
    enabled: true,
    theme: 'oreui',
    showTopSwitcher: true,
    pixelHeadingFont: true,
    customColors: {
      snow: DEFAULT_CUSTOM_COLORS.snow,
      'cool-dark': DEFAULT_CUSTOM_COLORS['cool-dark']
    },
    uninstalledBuiltinIds: [],
    privacy: Object.assign({}, DEFAULT_PRIVACY)
  };

  /* 运行时用户自定义已安装主题包列表 */
  let userInstalledPacks = [];

  function normalizeHexColor(value, fallback) {
    if (typeof value !== 'string') return fallback;
    const raw = value.trim().toLowerCase();
    if (/^#[0-9a-f]{6}$/.test(raw)) return raw;
    if (/^#[0-9a-f]{3}$/.test(raw)) {
      return '#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3];
    }
    return fallback;
  }

  function hexToRgb(hex) {
    const clean = normalizeHexColor(hex, '#4a90e2');
    return {
      r: parseInt(clean.slice(1, 3), 16),
      g: parseInt(clean.slice(3, 5), 16),
      b: parseInt(clean.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  /* 基于背景色计算纯色隐私遮盖色：默认 HSL 明度精确提亮 5%；极白背景（L > 95%）无法再提亮时微降 5% 保持可见纯色块。 */
  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      else if (max === gn) h = ((bn - rn) / d + 2) / 6;
      else h = ((rn - gn) / d + 4) / 6;
    }
    return { h, s, l };
  }

  function hslToRgb(h, s, l) {
    if (s === 0) {
      const v = Math.round(l * 255);
      return { r: v, g: v, b: v };
    }
    const hue2rgb = (p, q, t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    };
  }

  function computePrivacyMaskFromRgb(r, g, b) {
    const hsl = rgbToHsl(r, g, b);
    const nextL = hsl.l > 0.95 ? Math.max(0, hsl.l - 0.05) : Math.min(1, hsl.l + 0.05);
    const rgb = hslToRgb(hsl.h, hsl.s, nextL);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  function computePrivacyMaskHex(bgHex) {
    const { r, g, b } = hexToRgb(bgHex);
    return computePrivacyMaskFromRgb(r, g, b);
  }

  function mixHex(hex1, hex2, weight2) {
    const c1 = hexToRgb(hex1);
    const c2 = hexToRgb(hex2);
    const w = Math.max(0, Math.min(1, weight2));
    return rgbToHex(
      c1.r * (1 - w) + c2.r * w,
      c1.g * (1 - w) + c2.g * w,
      c1.b * (1 - w) + c2.b * w
    );
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const toLin = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  function ensureReadableOnLight(hex, maxLum) {
    let cur = hex;
    for (let i = 0; i < 8 && relativeLuminance(cur) > maxLum; i++) {
      cur = mixHex(cur, '#0b1220', 0.16);
    }
    return cur;
  }

  function ensureReadableOnDark(hex, minLum) {
    let cur = hex;
    for (let i = 0; i < 8 && relativeLuminance(cur) < minLum; i++) {
      cur = mixHex(cur, '#ffffff', 0.2);
    }
    return cur;
  }

  function sanitizeCssValue(val) {
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    if (!trimmed || trimmed.length > 4000) return null;
    if (/@import|javascript:|expression\s*\(|behavior\s*:/i.test(trimmed)) return null;
    if (/url\s*\(\s*['"]?\s*(?:https?:|\/\/)/i.test(trimmed)) return null;
    if (/[;{}]/.test(trimmed) && !trimmed.startsWith('url(') && !trimmed.startsWith('data:')) return null;
    return trimmed;
  }

  function sanitizeExtraCss(css) {
    if (typeof css !== 'string') return '';
    const trimmed = css.trim();
    if (!trimmed) return '';
    if (/@import|javascript:|expression\s*\(|behavior\s*:/i.test(trimmed)) {
      throw new Error('extraCss 包含被禁止的不安全语法（如 @import / javascript: / expression）');
    }
    if (/url\s*\(\s*['"]?\s*(?:https?:|\/\/)/i.test(trimmed)) {
      throw new Error('extraCss 禁止加载外部远程 URL，请将贴图以 data:image/ 内联到 assets 中');
    }
    return trimmed;
  }

  function escapeCssUrl(dataUri) {
    return dataUri.replace(/[\r\n]+/g, '').replace(/"/g, '%22');
  }

  /* 校验并规范化外部/内置主题包 JSON（Theme Pack SDK v1） */
  function validateAndNormalizePack(raw, options) {
    const allowBuiltinId = !!(options && options.allowBuiltinId);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('主题包必须是有效的 JSON 对象');
    }
    const serializedLen = JSON.stringify(raw).length;
    if (serializedLen > MAX_PACK_BYTES) {
      throw new Error('主题包体积超过 512 KB 上限');
    }
    if (raw.schemaVersion !== 1) {
      throw new Error('仅支持 schemaVersion 为 1 的主题包');
    }

    const id = typeof raw.id === 'string' ? raw.id.trim().toLowerCase() : '';
    if (!/^[a-z0-9][a-z0-9-]{1,31}$/.test(id)) {
      throw new Error('主题 id 格式无效（需为 2~32 位小写字母、数字或连字符）');
    }
    if (CORE_THEME_IDS.includes(id)) {
      throw new Error(`主题 id "${id}" 为系统核心保留字，不可覆盖`);
    }
    if (!allowBuiltinId && BUILTIN_PACK_IDS.includes(id)) {
      /* 允许用户重新导入同 ID 的官方包或魔改版 */
    }

    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name || name.length > 16) {
      throw new Error('主题名称 name 必须为 1~16 个字符');
    }
    const shortName = (typeof raw.shortName === 'string' && raw.shortName.trim())
      ? raw.shortName.trim().slice(0, 10)
      : name.slice(0, 10);

    const scheme = raw.scheme === 'dark' ? 'dark' : (raw.scheme === 'light' ? 'light' : '');
    if (!scheme) {
      throw new Error('scheme 必须为 "light" 或 "dark"');
    }

    const validFamilies = ['minimal', 'oreui', 'wood', 'custom'];
    const family = validFamilies.includes(raw.family) ? raw.family : 'minimal';

    const pal = (raw.palette && typeof raw.palette === 'object') ? raw.palette : {};
    const defaultCanvas = scheme === 'dark' ? '#1f1f1f' : '#eef2f7';
    const defaultSurface = scheme === 'dark' ? '#252526' : '#ffffff';
    const defaultHeader = scheme === 'dark' ? '#181818' : '#ffffff';
    const defaultSidebar = scheme === 'dark' ? '#181818' : '#ffffff';
    const defaultPrimary = scheme === 'dark' ? '#0078d4' : '#4a90e2';
    const defaultText = scheme === 'dark' ? '#e6e6e6' : '#141c27';

    const normalizedPalette = {
      primary: normalizeHexColor(pal.primary, defaultPrimary),
      primaryHover: pal.primaryHover ? normalizeHexColor(pal.primaryHover, '') : '',
      primaryActive: pal.primaryActive ? normalizeHexColor(pal.primaryActive, '') : '',
      canvas: normalizeHexColor(pal.canvas, defaultCanvas),
      surface: normalizeHexColor(pal.surface, defaultSurface),
      header: normalizeHexColor(pal.header, defaultHeader),
      sidebar: normalizeHexColor(pal.sidebar, defaultSidebar),
      text: normalizeHexColor(pal.text, defaultText),
      headerText: pal.headerText ? normalizeHexColor(pal.headerText, '') : '',
      border: pal.border ? normalizeHexColor(pal.border, '') : '',
      radius: typeof pal.radius === 'string' && /^\d{1,2}px$/.test(pal.radius.trim()) ? pal.radius.trim() : ''
    };

    const prev = (raw.preview && typeof raw.preview === 'object') ? raw.preview : {};
    const preview = {
      header: normalizeHexColor(prev.header, normalizedPalette.header),
      sidebar: normalizeHexColor(prev.sidebar, normalizedPalette.sidebar),
      canvas: normalizeHexColor(prev.canvas, normalizedPalette.canvas),
      card: normalizeHexColor(prev.card, normalizedPalette.surface),
      border: normalizeHexColor(prev.border, normalizedPalette.border || (scheme === 'dark' ? '#3c3c3c' : '#d4deeb')),
      accent: normalizeHexColor(prev.accent, normalizedPalette.primary),
      text: normalizeHexColor(prev.text, normalizedPalette.text)
    };

    const assets = {};
    if (raw.assets && typeof raw.assets === 'object') {
      for (const [k, v] of Object.entries(raw.assets)) {
        if (!/^[a-zA-Z0-9_-]{1,32}$/.test(k)) continue;
        if (typeof v === 'string' && /^data:image\/(svg\+xml|png|jpeg|webp);/i.test(v.trim())) {
          assets[k] = v.trim();
        }
      }
    }

    const tokens = {};
    if (raw.tokens && typeof raw.tokens === 'object') {
      for (const [k, v] of Object.entries(raw.tokens)) {
        if (!/^--(mcdev|mc)-[a-zA-Z0-9_-]+$/.test(k)) continue;
        const safeVal = sanitizeCssValue(v);
        if (safeVal) tokens[k] = safeVal;
      }
    }

    const extraCss = sanitizeExtraCss(raw.extraCss || '');

    return {
      schemaVersion: 1,
      id,
      name,
      shortName,
      version: typeof raw.version === 'string' ? raw.version.trim().slice(0, 20) : '1.0.0',
      author: typeof raw.author === 'string' ? raw.author.trim().slice(0, 40) : '',
      description: typeof raw.description === 'string' ? raw.description.trim().slice(0, 140) : '',
      scheme,
      family,
      preview,
      palette: normalizedPalette,
      assets,
      tokens,
      extraCss,
      customizable: false,
      removable: true,
      isBuiltinPack: BUILTIN_PACK_IDS.includes(id),
      useStaticRulesOnly: id === 'warm-wood' && !extraCss && Object.keys(assets).length === 0
    };
  }

  /* 根据 palette + scheme 自动推导完整的 50+ 语义 Token，让极简 8 色主题包开箱即用 */
  function derivePackTokens(pack) {
    const p = pack.palette;
    const isLight = pack.scheme === 'light';
    const primary = p.primary;
    const { r, g, b } = hexToRgb(primary);
    const primaryLum = relativeLuminance(primary);
    const onPrimary = primaryLum > 0.56 ? '#141c27' : '#ffffff';
    const headerLum = relativeLuminance(p.header);
    const headerText = p.headerText || (headerLum > 0.45 ? '#141c27' : '#f5f7fa');
    const headerTextMuted = headerLum > 0.45 ? mixHex(headerText, p.header, 0.38) : mixHex(headerText, p.header, 0.28);

    const primaryHover = p.primaryHover || (isLight ? mixHex(primary, '#000000', 0.14) : mixHex(primary, '#ffffff', 0.12));
    const primaryActive = p.primaryActive || mixHex(primary, '#000000', 0.22);

    const radiusLg = p.radius || (isLight ? '12px' : '6px');
    const radiusNum = parseInt(radiusLg, 10) || 10;
    const radiusMd = Math.max(4, radiusNum - 3) + 'px';
    const radiusSm = Math.max(2, radiusNum - 6) + 'px';

    if (isLight) {
      const borderSubtle = p.border || mixHex(p.canvas, '#334155', 0.16);
      const borderStrong = mixHex(borderSubtle, '#1e293b', 0.24);
      const borderHairline = mixHex(p.surface, borderSubtle, 0.55);
      const surfaceAlt = mixHex(p.surface, p.canvas, 0.48);
      const surfaceHover = mixHex(p.surface, primary, 0.08);
      const surfaceSunken = mixHex(p.surface, p.canvas, 0.65);
      const softBg = mixHex(primary, '#ffffff', 0.87);
      const navBorder = mixHex(primary, '#ffffff', 0.62);
      const textSafe = ensureReadableOnLight(primary, 0.24);
      const linkSafe = ensureReadableOnLight(primary, 0.28);
      const textSecondary = mixHex(p.text, p.surface, 0.26);
      const textMuted = mixHex(p.text, p.surface, 0.44);

      return {
        '--mcdev-bg-canvas': p.canvas,
        '--mcdev-bg-canvas-image': 'none',
        '--mcdev-bg-sidebar': p.sidebar,
        '--mcdev-bg-sidebar-image': 'none',
        '--mcdev-bg-header': p.header,
        '--mcdev-bg-header-image': 'none',
        '--mcdev-bg-surface': p.surface,
        '--mcdev-bg-surface-image': 'none',
        '--mcdev-bg-surface-alt': surfaceAlt,
        '--mcdev-bg-surface-hover': surfaceHover,
        '--mcdev-bg-surface-sunken': surfaceSunken,
        '--mcdev-bg-surface-deep': mixHex(p.canvas, '#000000', 0.08),
        '--mcdev-privacy-mask': computePrivacyMaskHex(p.surface),
        '--mcdev-privacy-mask-sunken': computePrivacyMaskHex(surfaceSunken),
        '--mcdev-privacy-mask-header': computePrivacyMaskHex(p.header),
        '--mcdev-bg-overlay': 'rgba(15, 23, 42, 0.36)',
        '--mcdev-loading-bg': 'rgba(255, 255, 255, 0.8)',
        '--mcdev-header-text': headerText,
        '--mcdev-header-text-muted': headerTextMuted,
        '--mcdev-header-shadow': '0 1px 0 ' + borderSubtle,
        '--mcdev-text-primary': p.text,
        '--mcdev-text-secondary': textSecondary,
        '--mcdev-text-muted': textMuted,
        '--mcdev-text-disabled': mixHex(p.text, p.surface, 0.56),
        '--mcdev-text-on-primary': onPrimary,
        '--mcdev-text-on-secondary': p.text,
        '--mcdev-border-strong': borderStrong,
        '--mcdev-border-subtle': borderSubtle,
        '--mcdev-border-hairline': borderHairline,
        '--mcdev-border-width': '1px',
        '--mcdev-card-border-width': '1px',
        '--mcdev-focus-ring': `rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-sort-caret': textMuted,
        '--mcdev-primary': primary,
        '--mcdev-primary-hover': primaryHover,
        '--mcdev-primary-active': primaryActive,
        '--mcdev-primary-shadow': 'transparent',
        '--mcdev-primary-tint': primary,
        '--mcdev-primary-soft': softBg,
        '--mcdev-link': linkSafe,
        '--mcdev-link-hover': mixHex(linkSafe, '#000000', 0.2),
        '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-secondary-bg': surfaceAlt,
        '--mcdev-secondary-hover': mixHex(surfaceAlt, primary, 0.1),
        '--mcdev-secondary-active': mixHex(surfaceAlt, primary, 0.18),
        '--mcdev-secondary-shadow': 'transparent',
        '--mcdev-secondary-border': borderSubtle,
        '--mcdev-disabled-bg': mixHex(p.canvas, '#ffffff', 0.35),
        '--mcdev-disabled-border': borderSubtle,
        '--mcdev-disabled-text': textMuted,
        '--mcdev-disabled-shadow': 'none',
        '--mcdev-danger': '#dc2626',
        '--mcdev-danger-hover': '#b91c1c',
        '--mcdev-danger-active': '#991b1b',
        '--mcdev-danger-shadow': 'transparent',
        '--mcdev-danger-text': '#c81e1e',
        '--mcdev-warning': '#d97706',
        '--mcdev-warning-text': '#b45309',
        '--mcdev-info': primary,
        '--mcdev-info-text': linkSafe,
        '--mcdev-success-text': linkSafe,
        '--mcdev-input-bg': p.surface,
        '--mcdev-input-hover-bg': surfaceAlt,
        '--mcdev-input-border': borderSubtle,
        '--mcdev-input-hover-border': borderStrong,
        '--mcdev-input-focus-border': primary,
        '--mcdev-input-shadow': '0 1px 2px rgba(15, 23, 42, 0.04)',
        '--mcdev-input-hover-shadow': '0 1px 3px rgba(15, 23, 42, 0.06)',
        '--mcdev-input-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-placeholder': textMuted,
        '--mcdev-select-bg': p.surface,
        '--mcdev-select-hover-bg': surfaceAlt,
        '--mcdev-select-focus-bg': p.surface,
        '--mcdev-select-text': p.text,
        '--mcdev-select-placeholder': textMuted,
        '--mcdev-select-caret': textSecondary,
        '--mcdev-select-border': borderSubtle,
        '--mcdev-select-shadow': '0 1px 2px rgba(15, 23, 42, 0.04)',
        '--mcdev-select-hover-shadow': '0 2px 6px rgba(15, 23, 42, 0.07)',
        '--mcdev-select-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-select-pad-bottom': '0px',
        '--mcdev-nav-item-bg': 'transparent',
        '--mcdev-nav-item-hover': surfaceHover,
        '--mcdev-nav-item-active-bg': softBg,
        '--mcdev-nav-item-active-border': navBorder,
        '--mcdev-nav-item-active-text': textSafe,
        '--mcdev-nav-indicator': primary,
        '--mcdev-switch-off-bg': borderStrong,
        '--mcdev-tab-bg': surfaceAlt,
        '--mcdev-tab-hover-bg': surfaceHover,
        '--mcdev-tab-active-bg': p.surface,
        '--mcdev-tab-active-text': textSafe,
        '--mcdev-tab-active-indicator': primary,
        '--mcdev-table-header-bg': surfaceAlt,
        '--mcdev-table-header-image': 'none',
        '--mcdev-table-row-bg': p.surface,
        '--mcdev-table-row-alt-bg': mixHex(p.surface, p.canvas, 0.25),
        '--mcdev-table-row-hover-bg': mixHex(primary, '#ffffff', 0.92),
        '--mcdev-table-border': borderHairline,
        '--mcdev-radius-sm': radiusSm,
        '--mcdev-radius-md': radiusMd,
        '--mcdev-radius-lg': radiusLg,
        '--mcdev-specular-top': 'transparent',
        '--mcdev-specular-bottom': 'transparent',
        '--mcdev-card-shadow': '0 4px 14px rgba(15, 23, 42, 0.05)',
        '--mcdev-dialog-shadow': '0 18px 44px rgba(15, 23, 42, 0.16)',
        '--mcdev-btn-bottom-pad': '0px',
        '--mcdev-btn-press-pad': '0px',
        '--mcdev-btn-primary-shadow': `0 2px 6px rgba(${r}, ${g}, ${b}, 0.24)`,
        '--mcdev-btn-primary-hover-shadow': `0 4px 12px rgba(${r}, ${g}, ${b}, 0.3)`,
        '--mcdev-btn-primary-active-shadow': 'inset 0 1px 2px rgba(0, 0, 0, 0.2)',
        '--mcdev-btn-secondary-shadow': 'none',
        '--mcdev-btn-secondary-hover-shadow': 'none',
        '--mcdev-btn-secondary-active-shadow': 'none',
        '--mcdev-btn-danger-shadow': 'none',
        '--mcdev-btn-danger-hover-shadow': 'none',
        '--mcdev-btn-danger-active-shadow': 'none',
        '--mcdev-btn-neutral-shadow': 'none',
        '--mcdev-btn-neutral-hover-shadow': 'none',
        '--mcdev-scroll-track': p.canvas,
        '--mcdev-scroll-thumb': borderStrong,
        '--mcdev-scroll-thumb-hover': mixHex(borderStrong, '#000000', 0.2),
        '--mc-core-off-black': p.surface,
        '--mc-core-rich-black': p.text,
        '--mc-core-grey-6': p.surface,
        '--mc-core-grey-5': p.canvas,
        '--mc-core-grey-4': borderSubtle,
        '--mc-core-grey-3': textMuted,
        '--mc-core-grey-2': textSecondary,
        '--mc-core-grey-1': p.text,
        '--mc-default-focus': primary,
        '--mcdev-font-sans': '"Inter", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',
        '--mcdev-font-heading': '"Inter", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
      };
    }

    /* 暗色主题包自动推导 */
    const borderSubtle = p.border || mixHex(p.surface, '#ffffff', 0.12);
    const borderStrong = mixHex(p.surface, '#ffffff', 0.22);
    const surfaceAlt = mixHex(p.surface, '#ffffff', 0.05);
    const surfaceHover = mixHex(p.surface, '#ffffff', 0.09);
    const surfaceSunken = mixHex(p.surface, '#000000', 0.18);
    const brightLink = ensureReadableOnDark(primary, 0.34);
    const textSecondary = mixHex(p.text, p.surface, 0.22);
    const textMuted = mixHex(p.text, p.surface, 0.42);

    return {
      '--mcdev-bg-canvas': p.canvas,
      '--mcdev-bg-canvas-image': 'none',
      '--mcdev-bg-sidebar': p.sidebar,
      '--mcdev-bg-sidebar-image': 'none',
      '--mcdev-bg-header': p.header,
      '--mcdev-bg-header-image': 'none',
      '--mcdev-bg-surface': p.surface,
      '--mcdev-bg-surface-image': 'none',
      '--mcdev-bg-surface-alt': surfaceAlt,
      '--mcdev-bg-surface-hover': surfaceHover,
      '--mcdev-bg-surface-sunken': surfaceSunken,
      '--mcdev-bg-surface-deep': mixHex(p.canvas, '#000000', 0.3),
      '--mcdev-privacy-mask': computePrivacyMaskHex(p.surface),
      '--mcdev-privacy-mask-sunken': computePrivacyMaskHex(surfaceSunken),
      '--mcdev-privacy-mask-header': computePrivacyMaskHex(p.header),
      '--mcdev-bg-overlay': 'rgba(0, 0, 0, 0.65)',
      '--mcdev-loading-bg': 'rgba(20, 20, 24, 0.72)',
      '--mcdev-header-text': headerText,
      '--mcdev-header-text-muted': headerTextMuted,
      '--mcdev-header-shadow': 'none',
      '--mcdev-text-primary': p.text,
      '--mcdev-text-secondary': textSecondary,
      '--mcdev-text-muted': textMuted,
      '--mcdev-text-disabled': textMuted,
      '--mcdev-text-on-primary': onPrimary,
      '--mcdev-text-on-secondary': p.text,
      '--mcdev-border-strong': borderStrong,
      '--mcdev-border-subtle': borderSubtle,
      '--mcdev-border-hairline': 'rgba(255, 255, 255, 0.08)',
      '--mcdev-border-width': '1px',
      '--mcdev-card-border-width': '1px',
      '--mcdev-focus-ring': primary,
      '--mcdev-sort-caret': textMuted,
      '--mcdev-primary': primary,
      '--mcdev-primary-hover': primaryHover,
      '--mcdev-primary-active': primaryActive,
      '--mcdev-primary-shadow': 'transparent',
      '--mcdev-primary-tint': brightLink,
      '--mcdev-primary-soft': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-link': brightLink,
      '--mcdev-link-hover': mixHex(brightLink, '#ffffff', 0.22),
      '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-secondary-bg': surfaceAlt,
      '--mcdev-secondary-hover': surfaceHover,
      '--mcdev-secondary-active': surfaceSunken,
      '--mcdev-secondary-shadow': 'transparent',
      '--mcdev-secondary-border': borderStrong,
      '--mcdev-disabled-bg': surfaceSunken,
      '--mcdev-disabled-border': borderSubtle,
      '--mcdev-disabled-text': textMuted,
      '--mcdev-disabled-shadow': 'none',
      '--mcdev-danger': '#c72e2e',
      '--mcdev-danger-hover': '#dc3a3a',
      '--mcdev-danger-active': '#a32222',
      '--mcdev-danger-shadow': 'transparent',
      '--mcdev-danger-text': '#f48771',
      '--mcdev-warning': '#cca700',
      '--mcdev-warning-text': '#e2c08d',
      '--mcdev-info': primary,
      '--mcdev-info-text': brightLink,
      '--mcdev-success-text': brightLink,
      '--mcdev-input-bg': surfaceAlt,
      '--mcdev-input-hover-bg': surfaceHover,
      '--mcdev-input-border': borderSubtle,
      '--mcdev-input-hover-border': borderStrong,
      '--mcdev-input-focus-border': primary,
      '--mcdev-input-shadow': 'none',
      '--mcdev-input-hover-shadow': 'none',
      '--mcdev-input-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-placeholder': textMuted,
      '--mcdev-select-bg': surfaceAlt,
      '--mcdev-select-hover-bg': surfaceHover,
      '--mcdev-select-focus-bg': surfaceSunken,
      '--mcdev-select-text': p.text,
      '--mcdev-select-placeholder': textMuted,
      '--mcdev-select-caret': textSecondary,
      '--mcdev-select-border': borderStrong,
      '--mcdev-select-shadow': 'none',
      '--mcdev-select-hover-shadow': 'none',
      '--mcdev-select-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-select-pad-bottom': '0px',
      '--mcdev-nav-item-bg': 'transparent',
      '--mcdev-nav-item-hover': surfaceHover,
      '--mcdev-nav-item-active-bg': surfaceHover,
      '--mcdev-nav-item-active-border': primary,
      '--mcdev-nav-item-active-text': '#ffffff',
      '--mcdev-nav-indicator': primary,
      '--mcdev-switch-off-bg': borderStrong,
      '--mcdev-tab-bg': surfaceAlt,
      '--mcdev-tab-hover-bg': surfaceHover,
      '--mcdev-tab-active-bg': p.canvas,
      '--mcdev-tab-active-text': '#ffffff',
      '--mcdev-tab-active-indicator': primary,
      '--mcdev-table-header-bg': surfaceAlt,
      '--mcdev-table-header-image': 'none',
      '--mcdev-table-row-bg': p.surface,
      '--mcdev-table-row-alt-bg': mixHex(p.surface, '#ffffff', 0.025),
      '--mcdev-table-row-hover-bg': surfaceHover,
      '--mcdev-table-border': borderSubtle,
      '--mcdev-radius-sm': radiusSm,
      '--mcdev-radius-md': radiusMd,
      '--mcdev-radius-lg': radiusLg,
      '--mcdev-specular-top': 'transparent',
      '--mcdev-specular-bottom': 'transparent',
      '--mcdev-card-shadow': 'none',
      '--mcdev-dialog-shadow': '0 12px 36px rgba(0, 0, 0, 0.56)',
      '--mcdev-btn-bottom-pad': '0px',
      '--mcdev-btn-press-pad': '0px',
      '--mcdev-btn-primary-shadow': 'none',
      '--mcdev-btn-primary-hover-shadow': 'none',
      '--mcdev-btn-primary-active-shadow': 'inset 0 1px 2px rgba(0, 0, 0, 0.35)',
      '--mcdev-btn-secondary-shadow': 'none',
      '--mcdev-btn-secondary-hover-shadow': 'none',
      '--mcdev-btn-secondary-active-shadow': 'none',
      '--mcdev-btn-danger-shadow': 'none',
      '--mcdev-btn-danger-hover-shadow': 'none',
      '--mcdev-btn-danger-active-shadow': 'none',
      '--mcdev-btn-neutral-shadow': 'none',
      '--mcdev-btn-neutral-hover-shadow': 'none',
      '--mcdev-scroll-track': surfaceSunken,
      '--mcdev-scroll-thumb': borderStrong,
      '--mcdev-scroll-thumb-hover': mixHex(borderStrong, '#ffffff', 0.16),
      '--mc-core-off-black': p.canvas,
      '--mc-core-rich-black': p.sidebar,
      '--mc-core-grey-6': p.surface,
      '--mc-core-grey-5': surfaceAlt,
      '--mc-core-grey-4': borderSubtle,
      '--mc-core-grey-3': textSecondary,
      '--mc-core-grey-2': p.text,
      '--mc-core-grey-1': p.text,
      '--mc-core-green-5': primary,
      '--mc-core-green-6': primaryActive,
      '--mc-core-green-3': brightLink,
      '--mc-core-green-2': brightLink,
      '--mc-default-focus': primary,
      '--mcdev-font-sans': '"Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',
      '--mcdev-font-heading': '"Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
    };
  }

  /* 将单个主题包编译为带作用域的安全 CSS 文本 */
  function compilePackToCss(pack) {
    if (pack.useStaticRulesOnly) return '';
    const sel = `html[data-mcdev-enabled="true"][data-mcdev-theme="${pack.id}"]`;
    const mergedTokens = Object.assign({}, derivePackTokens(pack), pack.tokens);

    const lines = [];
    lines.push(`${sel} {`);
    lines.push(`  color-scheme: ${pack.scheme};`);
    for (const [k, uri] of Object.entries(pack.assets || {})) {
      lines.push(`  --mcdev-asset-${k}: url("${escapeCssUrl(uri)}");`);
    }
    for (const [k, v] of Object.entries(mergedTokens)) {
      lines.push(`  ${k}: ${v};`);
    }
    lines.push('}');

    /* 为没有手写侧栏规则的极简类自定义包补全漂亮默认侧栏与选中态 */
    if (pack.family === 'minimal') {
      lines.push(`${sel} .sidebar-container .MC_Tabs_tablist_tab, ${sel} .sidebar-container .source-child { width: calc(100% - 24px) !important; margin: 3px 12px !important; padding: 0 12px !important; height: 38px !important; min-height: 38px !important; border-radius: var(--mcdev-radius-md) !important; }`);
      lines.push(`${sel} .sidebar-container .MC_Tabs_tablist_tab:hover, ${sel} .sidebar-container .source-child:hover { background-color: var(--mcdev-nav-item-hover) !important; color: var(--mcdev-text-primary) !important; }`);
      lines.push(`${sel} .sidebar-container .child-item.active .MC_Tabs_tablist_tab, ${sel} .sidebar-container .MC_Tabs_tablist_tab[aria-selected="true"], ${sel} .sidebar-container .MC_Tabs_tablist_tab.active { background-color: var(--mcdev-nav-item-active-bg) !important; color: var(--mcdev-nav-item-active-text) !important; border-color: var(--mcdev-nav-item-active-border, var(--mcdev-primary)) !important; font-weight: 700 !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile, ${sel} .tabs .tab-box .tab-item:not(.nav):not(.transparent) { border-radius: var(--mcdev-radius-md) !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile.active, ${sel} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) { background-color: var(--mcdev-primary) !important; color: var(--mcdev-text-on-primary) !important; border-color: transparent !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile.active *, ${sel} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * { color: var(--mcdev-text-on-primary) !important; }`);
      lines.push(`${sel} .theme-card.is-selected { background-color: var(--mcdev-primary-soft) !important; border-color: var(--mcdev-primary) !important; }`);
      lines.push(`${sel} .mcdev-sw-option.is-active { background-color: var(--mcdev-primary-soft) !important; border-color: var(--mcdev-primary) !important; color: var(--mcdev-nav-item-active-text) !important; }`);
    }

    if (pack.extraCss) {
      lines.push(pack.extraCss.replace(/\{\{\s*theme\s*\}\}/g, sel));
    }

    return lines.join('\n');
  }

  function getBuiltinPacksMap() {
    const rawList = Array.isArray(globalScope.MCDEV_BUILTIN_PACKS) ? globalScope.MCDEV_BUILTIN_PACKS : [];
    const map = {};
    for (const raw of rawList) {
      try {
        const pack = validateAndNormalizePack(raw, { allowBuiltinId: true });
        map[pack.id] = pack;
      } catch (_) {}
    }
    return map;
  }

  function getInstalledPacks() {
    return userInstalledPacks.slice();
  }

  function setInstalledPacks(rawList) {
    const next = [];
    const seen = new Set();
    for (const item of Array.isArray(rawList) ? rawList : []) {
      try {
        const pack = validateAndNormalizePack(item, { allowBuiltinId: true });
        if (!seen.has(pack.id)) {
          seen.add(pack.id);
          next.push(pack);
        }
      } catch (_) {}
    }
    userInstalledPacks = next;
    return userInstalledPacks;
  }

  /* 获取当前所有可用主题（核心主题 + 未卸载的预装主题包 + 用户导入主题包） */
  function getActiveThemeRegistry(settings) {
    const rawUninstalled = settings && Array.isArray(settings.uninstalledBuiltinIds)
      ? settings.uninstalledBuiltinIds
      : [];
    const uninstalled = new Set(rawUninstalled);
    const builtinMap = getBuiltinPacksMap();
    const map = {};
    const order = [];

    for (const id of CORE_THEME_IDS) {
      if (id !== 'original' && uninstalled.has(id)) continue;
      map[id] = CORE_THEMES[id];
      order.push(id);
    }

    const userMap = {};
    for (const pack of userInstalledPacks) {
      userMap[pack.id] = pack;
    }

    /* 预装官方可软卸载皮肤包（居家木纹、极简工业、奶油曲奇、橙色警告、贺新春）：若用户导入了同 ID 魔改版则优先使用用户版 */
    for (const id of BUILTIN_PACK_IDS) {
      if (uninstalled.has(id)) continue;
      const pack = userMap[id] || builtinMap[id];
      if (pack) {
        map[id] = pack;
        order.push(id);
      }
    }

    /* 用户自制扩展包 */
    for (const pack of userInstalledPacks) {
      if (BUILTIN_PACK_IDS.includes(pack.id) || CORE_THEME_IDS.includes(pack.id)) continue;
      map[pack.id] = pack;
      order.push(pack.id);
    }

    return { map, order };
  }

  function syncPackStyles(doc) {
    const targetDoc = doc || document;
    if (!targetDoc) return;
    const builtinMap = getBuiltinPacksMap();
    const allPacks = new Map();
    for (const [id, pack] of Object.entries(builtinMap)) allPacks.set(id, pack);
    for (const pack of userInstalledPacks) allPacks.set(pack.id, pack);

    const cssChunks = [];
    for (const pack of allPacks.values()) {
      const compiled = compilePackToCss(pack);
      if (compiled) cssChunks.push(`/* === ThemePack: ${pack.id} === */\n${compiled}`);
    }

    let styleEl = targetDoc.getElementById(PACK_STYLE_ID);
    if (!styleEl) {
      styleEl = targetDoc.createElement('style');
      styleEl.id = PACK_STYLE_ID;
      const parent = targetDoc.head || targetDoc.documentElement;
      if (parent) parent.appendChild(styleEl);
    }
    styleEl.textContent = cssChunks.join('\n\n');
  }

  function buildCustomAccentVars(hex, scheme) {
    const primary = normalizeHexColor(hex, scheme === 'dark' ? DEFAULT_CUSTOM_COLORS['cool-dark'] : DEFAULT_CUSTOM_COLORS.snow);
    const { r, g, b } = hexToRgb(primary);
    const lum = relativeLuminance(primary);
    const onPrimary = lum > 0.56 ? '#141c27' : '#ffffff';

    if (scheme === 'light') {
      const hover = mixHex(primary, '#000000', 0.14);
      const active = mixHex(primary, '#000000', 0.24);
      const softBg = mixHex(primary, '#ffffff', 0.87);
      const navBorder = mixHex(primary, '#ffffff', 0.62);
      const rowHover = mixHex(primary, '#ffffff', 0.93);
      const textSafe = ensureReadableOnLight(primary, 0.24);
      const linkSafe = ensureReadableOnLight(primary, 0.28);
      const linkHover = mixHex(linkSafe, '#000000', 0.2);
      return {
        '--mcdev-primary': primary,
        '--mcdev-primary-hover': hover,
        '--mcdev-primary-active': active,
        '--mcdev-primary-tint': primary,
        '--mcdev-primary-soft': softBg,
        '--mcdev-text-on-primary': onPrimary,
        '--mcdev-link': linkSafe,
        '--mcdev-link-hover': linkHover,
        '--mcdev-success-text': linkSafe,
        '--mcdev-info': primary,
        '--mcdev-info-text': linkSafe,
        '--mcdev-nav-indicator': primary,
        '--mcdev-nav-item-active-bg': softBg,
        '--mcdev-nav-item-active-border': navBorder,
        '--mcdev-nav-item-active-text': textSafe,
        '--mcdev-tab-active-text': textSafe,
        '--mcdev-tab-active-indicator': primary,
        '--mcdev-table-row-hover-bg': rowHover,
        '--mcdev-focus-ring': `rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-input-focus-border': primary,
        '--mcdev-input-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-select-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-btn-primary-shadow': `0 2px 6px rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-btn-primary-hover-shadow': `0 4px 12px rgba(${r}, ${g}, ${b}, 0.32)`,
        '--mc-core-green-5': primary,
        '--mc-core-green-6': hover,
        '--mc-core-green-3': linkSafe,
        '--mc-core-green-2': linkHover,
        '--mc-default-focus': primary
      };
    }

    const hover = lum < 0.35 ? mixHex(primary, '#ffffff', 0.12) : mixHex(primary, '#000000', 0.1);
    const active = mixHex(primary, '#000000', 0.18);
    const brightLink = ensureReadableOnDark(primary, 0.34);
    const brightHover = mixHex(brightLink, '#ffffff', 0.22);
    return {
      '--mcdev-primary': primary,
      '--mcdev-primary-hover': hover,
      '--mcdev-primary-active': active,
      '--mcdev-primary-tint': brightLink,
      '--mcdev-primary-soft': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-text-on-primary': onPrimary,
      '--mcdev-link': brightLink,
      '--mcdev-link-hover': brightHover,
      '--mcdev-success-text': brightLink,
      '--mcdev-info': primary,
      '--mcdev-info-text': brightLink,
      '--mcdev-nav-indicator': primary,
      '--mcdev-tab-active-indicator': primary,
      '--mcdev-focus-ring': primary,
      '--mcdev-input-focus-border': primary,
      '--mcdev-input-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-select-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mc-core-green-5': primary,
      '--mc-core-green-6': active,
      '--mc-core-green-3': brightLink,
      '--mc-core-green-2': brightLink,
      '--mc-default-focus': primary
    };
  }

  function clearCustomAccentVars(rootEl) {
    if (!rootEl) return;
    for (const key of CUSTOM_COLOR_VAR_KEYS) {
      rootEl.style.removeProperty(key);
    }
  }

  function getThemeAccent(settings, themeId) {
    const safe = normalizeSettings(settings);
    if (themeId === 'snow') return safe.customColors.snow;
    if (themeId === 'cool-dark') return safe.customColors['cool-dark'];
    const { map } = getActiveThemeRegistry(safe);
    return (map[themeId] && map[themeId].preview && map[themeId].preview.accent) || '#3c8527';
  }

  function normalizeSettings(raw) {
    const src = raw || {};
    const merged = Object.assign({}, DEFAULT_SETTINGS, src);
    merged.enabled = merged.enabled !== false;
    merged.showTopSwitcher = merged.showTopSwitcher !== false;
    merged.pixelHeadingFont = merged.pixelHeadingFont !== false;

    const rawColors = (src.customColors && typeof src.customColors === 'object') ? src.customColors : {};
    const customColors = {
      snow: normalizeHexColor(rawColors.snow, DEFAULT_CUSTOM_COLORS.snow),
      'cool-dark': normalizeHexColor(rawColors['cool-dark'], DEFAULT_CUSTOM_COLORS['cool-dark'])
    };

    const rawUninstalled = Array.isArray(src.uninstalledBuiltinIds) ? src.uninstalledBuiltinIds : [];
    const uninstalledBuiltinIds = [...new Set(rawUninstalled.filter((id) => REMOVABLE_BUILTIN_IDS.includes(id)))];

    const rawPrivacy = (src.privacy && typeof src.privacy === 'object') ? src.privacy : {};
    const privacy = {
      hideIncome: rawPrivacy.hideIncome === true,
      hideComponent: rawPrivacy.hideComponent === true,
      hideSensitive: rawPrivacy.hideSensitive === true
    };

    let chosen = src.theme || src.fixedTheme || DEFAULT_SETTINGS.theme;
    if (LEGACY_THEME_MAP[chosen]) chosen = LEGACY_THEME_MAP[chosen];

    const tempSafe = {
      enabled: merged.enabled,
      theme: DEFAULT_SETTINGS.theme,
      showTopSwitcher: merged.showTopSwitcher,
      pixelHeadingFont: merged.pixelHeadingFont,
      customColors,
      uninstalledBuiltinIds,
      privacy
    };
    const { map, order } = getActiveThemeRegistry(tempSafe);
    if (map[chosen]) {
      tempSafe.theme = chosen;
    } else if (map[DEFAULT_SETTINGS.theme]) {
      tempSafe.theme = DEFAULT_SETTINGS.theme;
    } else {
      tempSafe.theme = order.find((id) => id !== 'original') || 'original';
    }
    return tempSafe;
  }

  function injectWoodAssetVars(rootEl) {
    if (!rootEl || typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.getURL) return;
    if (rootEl.dataset.mcdevWoodAssetsReady === '1') return;
    rootEl.style.setProperty(
      '--mcdev-wood-cartoon-tex',
      `url("${chrome.runtime.getURL('src/assets/wood-cartoon-h.svg')}")`
    );
    rootEl.dataset.mcdevWoodAssetsReady = '1';
  }

  function applyPrivacyAttributesToRoot(rootEl, safe) {
    if (!rootEl || !safe || !safe.privacy) return;
    rootEl.setAttribute('data-mcdev-privacy-income', safe.privacy.hideIncome ? 'true' : 'false');
    rootEl.setAttribute('data-mcdev-privacy-component', safe.privacy.hideComponent ? 'true' : 'false');
    rootEl.setAttribute('data-mcdev-privacy-sensitive', safe.privacy.hideSensitive ? 'true' : 'false');
  }

  function applyThemeToRoot(rootEl, settings) {
    if (!rootEl) return null;
    injectWoodAssetVars(rootEl);
    syncPackStyles(rootEl.ownerDocument || document);
    const safe = normalizeSettings(settings);
    applyPrivacyAttributesToRoot(rootEl, safe);
    if (!safe.enabled || safe.theme === 'original') {
      clearCustomAccentVars(rootEl);
      rootEl.removeAttribute('data-mcdev-scheme');
      rootEl.removeAttribute('data-mcdev-family');
      rootEl.removeAttribute('data-mcdev-pixel-font');
      rootEl.setAttribute('data-mcdev-enabled', 'false');
      if (safe.theme === 'original') {
        rootEl.setAttribute('data-mcdev-theme', 'original');
      } else {
        rootEl.removeAttribute('data-mcdev-theme');
      }
      return null;
    }

    const { map } = getActiveThemeRegistry(safe);
    const meta = map[safe.theme] || CORE_THEMES.oreui;
    rootEl.setAttribute('data-mcdev-enabled', 'true');
    rootEl.setAttribute('data-mcdev-theme', meta.id);
    rootEl.setAttribute('data-mcdev-scheme', meta.scheme);
    rootEl.setAttribute('data-mcdev-family', meta.family);
    rootEl.setAttribute(
      'data-mcdev-pixel-font',
      safe.pixelHeadingFont && meta.family === 'oreui' ? 'true' : 'false'
    );

    if (meta.customizable) {
      const vars = buildCustomAccentVars(safe.customColors[meta.id], meta.scheme);
      for (const [k, v] of Object.entries(vars)) {
        rootEl.style.setProperty(k, v);
      }
    } else {
      clearCustomAccentVars(rootEl);
    }

    return meta;
  }

  globalScope.MCDEV_OREUI = {
    STORAGE_KEY,
    LOCAL_CACHE_KEY,
    PACKS_STORAGE_KEY,
    PACKS_CACHE_KEY,
    CORE_THEME_IDS,
    BUILTIN_PACK_IDS,
    REMOVABLE_BUILTIN_IDS,
    DEFAULT_SETTINGS,
    DEFAULT_PRIVACY,
    DEFAULT_CUSTOM_COLORS,
    PRESET_COLORS,
    normalizeHexColor,
    computePrivacyMaskFromRgb,
    computePrivacyMaskHex,
    validateAndNormalizePack,
    getInstalledPacks,
    setInstalledPacks,
    getActiveThemeRegistry,
    syncPackStyles,
    normalizeSettings,
    getThemeAccent,
    applyThemeToRoot
  };
})(localScope);
  /* 自研跨平台专业调色板组件（HSV 2D画布 + 色相条 + 明度条 + R/G/B/V 实时联动），彻底替代原生 input[type=color]，避免弹窗失焦关闭与手机端弹出固定色块。 */
(function initMcDevColorPicker(globalScope) {
  'use strict';

  let lastDragEndAt = 0;

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function hexToRgb(hex) {
    const raw = typeof hex === 'string' ? hex.trim().replace(/^#/, '') : '';
    const full = raw.length === 3
      ? raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2]
      : (/^[0-9a-fA-F]{6}$/.test(raw) ? raw : '4a90e2');
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  function rgbToHsv(r, g, b) {
    const rn = clamp(r, 0, 255) / 255;
    const gn = clamp(g, 0, 255) / 255;
    const bn = clamp(b, 0, 255) / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = 60 * (((gn - bn) / d) % 6);
      else if (max === gn) h = 60 * ((bn - rn) / d + 2);
      else h = 60 * ((rn - gn) / d + 4);
    }
    if (h < 0) h += 360;
    const s = max === 0 ? 0 : (d / max) * 100;
    const v = max * 100;
    return { h, s, v };
  }

  function hsvToRgb(h, s, v) {
    const hn = ((h % 360) + 360) % 360;
    const sn = clamp(s, 0, 100) / 100;
    const vn = clamp(v, 0, 100) / 100;
    const c = vn * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = vn - c;
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;
    if (hn < 60) [r1, g1, b1] = [c, x, 0];
    else if (hn < 120) [r1, g1, b1] = [x, c, 0];
    else if (hn < 180) [r1, g1, b1] = [0, c, x];
    else if (hn < 240) [r1, g1, b1] = [0, x, c];
    else if (hn < 300) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];
    return {
      r: Math.round((r1 + m) * 255),
      g: Math.round((g1 + m) * 255),
      b: Math.round((b1 + m) * 255)
    };
  }

  /* 拖拽结束 180ms 内阻止外层面板被误判为“点击空白处”而关闭 */
  function isRecentlyDragging() {
    return Date.now() - lastDragEndAt < 180;
  }

  function bindDragTrack(el, onRatio) {
    let dragging = false;

    const handlePoint = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = clamp((clientX - rect.left) / rect.width, 0, 1);
      const ry = clamp((clientY - rect.top) / rect.height, 0, 1);
      onRatio(rx, ry);
    };

    el.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      event.stopPropagation();
      dragging = true;
      lastDragEndAt = Date.now();
      if (typeof el.setPointerCapture === 'function') {
        try { el.setPointerCapture(event.pointerId); } catch (_) {}
      }
      handlePoint(event.clientX, event.clientY);
    });

    el.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      event.preventDefault();
      event.stopPropagation();
      lastDragEndAt = Date.now();
      handlePoint(event.clientX, event.clientY);
    });

    const stopDrag = (event) => {
      if (!dragging) return;
      event.stopPropagation();
      dragging = false;
      lastDragEndAt = Date.now();
      if (typeof el.releasePointerCapture === 'function') {
        try { el.releasePointerCapture(event.pointerId); } catch (_) {}
      }
    };

    el.addEventListener('pointerup', stopDrag);
    el.addEventListener('pointercancel', stopDrag);
  }

  function createColorPicker(options) {
    const onChange = options && typeof options.onChange === 'function' ? options.onChange : () => {};
    const initRgb = hexToRgb(options && options.initialHex);
    let hsv = rgbToHsv(initRgb.r, initRgb.g, initRgb.b);

    const root = document.createElement('div');
    root.className = 'mcdev-cp';
    root.addEventListener('click', (event) => event.stopPropagation());
    root.addEventListener('pointerdown', (event) => event.stopPropagation());

    /* 第 1 列：2D 饱和度/明度画布 */
    const svPanel = document.createElement('div');
    svPanel.className = 'mcdev-cp-sv';
    const svWhite = document.createElement('div');
    svWhite.className = 'mcdev-cp-sv-white';
    const svBlack = document.createElement('div');
    svBlack.className = 'mcdev-cp-sv-black';
    const svCursor = document.createElement('div');
    svCursor.className = 'mcdev-cp-sv-cursor';
    svPanel.appendChild(svWhite);
    svPanel.appendChild(svBlack);
    svPanel.appendChild(svCursor);

    /* 第 2 列：竖向全光谱色相条（与参考图一致：顶红→紫→蓝→青→绿→黄→底红） */
    const hueBar = document.createElement('div');
    hueBar.className = 'mcdev-cp-hue';
    const hueThumb = document.createElement('div');
    hueThumb.className = 'mcdev-cp-bar-thumb';
    hueBar.appendChild(hueThumb);

    /* 第 3 列：竖向明度条（当前色相与饱和度下 100% 亮色到底部纯黑） */
    const valBar = document.createElement('div');
    valBar.className = 'mcdev-cp-val';
    const valThumb = document.createElement('div');
    valThumb.className = 'mcdev-cp-bar-thumb';
    valBar.appendChild(valThumb);

    /* 第 4 列：实时预览色块 + R / G / B / V(0-100) 四格数值输入 */
    const side = document.createElement('div');
    side.className = 'mcdev-cp-side';

    const previewBox = document.createElement('div');
    previewBox.className = 'mcdev-cp-preview';
    const previewInner = document.createElement('div');
    previewInner.className = 'mcdev-cp-preview-fill';
    previewBox.appendChild(previewInner);
    side.appendChild(previewBox);

    function createNumCell(tag, min, max, onInputVal) {
      const wrap = document.createElement('label');
      wrap.className = 'mcdev-cp-field';
      const input = document.createElement('input');
      input.type = 'number';
      input.inputMode = 'numeric';
      input.min = String(min);
      input.max = String(max);
      input.step = '1';
      input.className = 'mcdev-cp-num';
      input.setAttribute('aria-label', tag);
      const badge = document.createElement('span');
      badge.className = 'mcdev-cp-tag';
      badge.textContent = tag;

      input.addEventListener('click', (event) => event.stopPropagation());
      input.addEventListener('input', (event) => {
        event.stopPropagation();
        const parsed = parseInt(input.value, 10);
        if (Number.isNaN(parsed)) return;
        onInputVal(clamp(parsed, min, max));
      });
      input.addEventListener('blur', () => syncVisuals(false));

      wrap.appendChild(input);
      wrap.appendChild(badge);
      return { wrap, input };
    }

    const rField = createNumCell('R', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(val, cur.g, cur.b);
      syncVisuals(true, rField.input);
    });
    const gField = createNumCell('G', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(cur.r, val, cur.b);
      syncVisuals(true, gField.input);
    });
    const bField = createNumCell('B', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(cur.r, cur.g, val);
      syncVisuals(true, bField.input);
    });
    const vField = createNumCell('V', 0, 100, (val) => {
      hsv.v = val;
      syncVisuals(true, vField.input);
    });

    side.appendChild(rField.wrap);
    side.appendChild(gField.wrap);
    side.appendChild(bField.wrap);
    side.appendChild(vField.wrap);

    root.appendChild(svPanel);
    root.appendChild(hueBar);
    root.appendChild(valBar);
    root.appendChild(side);

    function syncVisuals(emit, skipInputEl) {
      const rgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      const fullHueHex = (() => {
        const c = hsvToRgb(hsv.h, 100, 100);
        return rgbToHex(c.r, c.g, c.b);
      })();
      const topValHex = (() => {
        const c = hsvToRgb(hsv.h, hsv.s, 100);
        return rgbToHex(c.r, c.g, c.b);
      })();

      svPanel.style.backgroundColor = fullHueHex;
      svCursor.style.left = `clamp(6px, ${clamp(hsv.s, 0, 100)}%, calc(100% - 6px))`;
      svCursor.style.top = `clamp(6px, ${clamp(100 - hsv.v, 0, 100)}%, calc(100% - 6px))`;

      /* 参考图彩虹条：顶部 360°（红），底部 0°（红） */
      const hueRatio = hsv.h === 0 ? 1 : clamp(1 - hsv.h / 360, 0, 1);
      hueThumb.style.top = `clamp(2px, ${hueRatio * 100}%, calc(100% - 2px))`;

      valBar.style.background = `linear-gradient(to bottom, ${topValHex} 0%, #000000 100%)`;
      valThumb.style.top = `clamp(2px, ${clamp(100 - hsv.v, 0, 100)}%, calc(100% - 2px))`;

      previewInner.style.backgroundColor = hex;
      if (skipInputEl !== rField.input) rField.input.value = String(rgb.r);
      if (skipInputEl !== gField.input) gField.input.value = String(rgb.g);
      if (skipInputEl !== bField.input) bField.input.value = String(rgb.b);
      if (skipInputEl !== vField.input) vField.input.value = String(Math.round(hsv.v));

      if (emit) onChange(hex);
    }

    bindDragTrack(svPanel, (rx, ry) => {
      hsv.s = rx * 100;
      hsv.v = (1 - ry) * 100;
      syncVisuals(true);
    });

    bindDragTrack(hueBar, (_rx, ry) => {
      hsv.h = ry >= 0.998 ? 0 : (1 - ry) * 360;
      syncVisuals(true);
    });

    bindDragTrack(valBar, (_rx, ry) => {
      hsv.v = (1 - ry) * 100;
      syncVisuals(true);
    });

    syncVisuals(false);

    return {
      el: root,
      setHex(nextHex) {
        const rgb = hexToRgb(nextHex);
        const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
        if (rgb.r === cur.r && rgb.g === cur.g && rgb.b === cur.b) return;
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        syncVisuals(false);
      }
    };
  }

  globalScope.MCDEV_COLOR_PICKER = {
    createColorPicker,
    isRecentlyDragging
  };
})(localScope);
  /* 运行时隐私防护引擎：动态识别全站收益、组件与敏感资料节点，实时采样所在背景色并提亮 5% 生成不可逆纯色块。 */
(function initMcDevPrivacy(globalScope) {
  'use strict';

  const MASK_CLASSES = [
    'mcdev-pmask-block',
    'mcdev-pmask-cell',
    'mcdev-pmask-inline',
    'mcdev-pmask-col-value',
    'mcdev-pmask-input',
    'mcdev-pmask-media',
    'mcdev-pmask-kv',
    'mcdev-pmask-suffix'
  ];

  const INCOME_TABLE_LABELS = new Set([
    '当前月收益',
    '累计可结算收益',
    '消耗钻石',
    '激励金额',
    '罚款金额',
    '畅玩计划收益',
    '网络服预估用量成本',
    '税费',
    '调整后结算金额',
    '当月结算收益',
    '当月单次视频播放价值',
    '单次曝光收益',
    '当月广告收益',
    '收益',
    '绿宝石',
    '钻石流水',
    '可分成流水',
    '开发者分成',
    '消费金额',
    '分成金额',
    '分成比例',
    '商品价格',
    '预估金额(钻石)',
    '实际扣款(钻石)',
    '出价',
    '成交价格',
    '最低价格',
    '最高价格',
    '价格',
    '原价',
    '活动期间模组折扣价',
    '活动期间合辑折扣价',
    '销售总量',
    '新增购买',
    '付费人数',
    '日活',
    '日均活跃',
    '日均新增购买',
    '月活跃人数',
    '日均付费玩家',
    '月浏览次数',
    '月广告下载量',
    '展示次数',
    '展示数',
    '愿望单增量',
    '愿望单移除',
    '愿望单转化',
    '愿望单赠送',
    '当天退款数',
    '该原因退款数量',
    '账号粉丝数',
    '组件涨粉'
  ]);

  const COMPONENT_TABLE_LABELS = new Set([
    '资源名称',
    '资源ID',
    '组件名称',
    '组件ID',
    '模组名称',
    '模组名',
    '模组ID',
    '游戏名称',
    '游戏ID',
    '商品名称',
    '商品ID',
    '合辑名称',
    '合集名称',
    '相关模组',
    '推广作品名称',
    '作品名称',
    '可参与模组',
    '可参加活动的资源',
    '审核中资源',
    '已参与活动',
    '消费物品',
    '申请内容',
    '任务名称',
    '任务ID',
    '推广任务',
    '推广ID',
    '订单ID',
    '订单编号'
  ]);

  const COMPONENT_FORM_LABELS = new Set([
    '资源名称',
    '资源ID',
    '组件名称',
    '组件ID',
    '模组名称',
    '模组名',
    '模组ID',
    '名称/ID',
    '游戏名称',
    '游戏ID',
    '商品名称',
    '商品ID',
    '模组码',
    '靓号模组码',
    '合集名称',
    '加入合集',
    '推广内容',
    '推广ID',
    '作品名称',
    '消费物品',
    '订单ID',
    '订单编号'
  ]);

  const INCOME_FORM_LABELS = new Set([
    '消费金额',
    '商品价格',
    '原定价',
    '官方平台原定价',
    '原价',
    '分成金额',
    '收益',
    '实际收益',
    '现金收益'
  ]);

  const SENSITIVE_ROW_LABELS = new Set([
    '我的昵称',
    '开发者ID',
    'UP主ID',
    '真实姓名',
    '手机号码',
    '手机号',
    'QQ号码',
    '玩家账户',
    '绑定消息同步邮箱',
    '公司名称',
    '供应商名称',
    '关联银行卡',
    '收款银行卡号',
    '关联银行卡号',
    '银行卡号',
    '开户银行',
    '收款银行名称',
    '收款银行',
    '开户支行',
    'swiftcode',
    '开户名称',
    '支行所在省',
    '所在市',
    '我的收益',
    '我的up主收益',
    '未提取收益',
    '我的竞拍保证金',
    '我的邀请码',
    '主页地址',
    '开发者信息',
    '适用企业增值税率',
    '官方认证等级',
    '等级',
    '积分',
    '在售组件总数',
    '每月最大上传数量'
  ]);

  const SENSITIVE_INCOME_ROW_LABELS = new Set([
    '我的收益',
    '我的up主收益',
    '未提取收益',
    '我的竞拍保证金'
  ]);

  const SENSITIVE_FORM_LABELS = new Set([
    '开户人真实姓名',
    '真实姓名',
    '姓名',
    '手机号',
    '手机号码',
    'QQ号码',
    '身份证号',
    '身份证',
    '账号运营人身份证',
    '银行卡号',
    '关联银行卡号',
    '收款银行卡号',
    '银行卡照片',
    '开户银行',
    '收款银行',
    '收款银行名称',
    '开户支行',
    '支行所在省',
    '支行省份',
    '支行城市',
    '所在市',
    '开户名称',
    '供应商名称',
    '公司名称',
    '营业执照',
    '企业认证申请公函',
    '邮箱',
    '绑定邮箱',
    '电子邮箱',
    '玩家ID',
    '我的头像',
    '头像',
    '开发者头像'
  ]);

  const SENSITIVE_TABLE_LABELS = new Set([
    '开发者账号ID',
    '网易通行证账号',
    '申请开发者名称'
  ]);

  const INCOME_KV_PREFIXES = [
    '总收益：',
    '总收益:',
    '本月消耗钻石总数：',
    '本月分成流水：',
    '提交税费：',
    '本月税后流水：',
    '适用增值税率：'
  ];

  const SENSITIVE_KV_PREFIXES = [
    '总收益：',
    '总收益:',
    '本月分成流水：',
    '本月税后流水：',
    '供应商名称：',
    '收款银行：',
    '银行卡号：',
    '真实姓名：'
  ];

  const COMPONENT_KV_PREFIXES = ['您将删除：'];

  let currentPrivacy = { hideIncome: false, hideComponent: false, hideSensitive: false };
  let domObserver = null;
  let rootObserver = null;
  let rafId = 0;
  let forceRecolor = false;
  const markedElements = new Set();
  const bgColorCache = new Map();

  function cleanLabelText(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/[\s\u00a0]+/g, ' ')
      .trim()
      .replace(/[:：*]+$/g, '')
      .replace(/^\*+/g, '')
      .trim();
  }

  function isInsideExtensionUI(el) {
    return !!(el && el.closest && el.closest('#mcdev-oreui-switcher'));
  }

  function isPublicRankingTable(tableEl) {
    return !!(tableEl && tableEl.closest && tableEl.closest('.works-list, .listView'));
  }

  function parseCssRgba(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      a: m[4] === undefined ? 1 : Number(m[4])
    };
  }

  function computeMaskHexFromRgbFallback(r, g, b) {
    const core = globalScope.MCDEV_OREUI;
    if (core && typeof core.computePrivacyMaskFromRgb === 'function') {
      return core.computePrivacyMaskFromRgb(r, g, b);
    }
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      else if (max === gn) h = ((bn - rn) / d + 2) / 6;
      else h = ((rn - gn) / d + 4) / 6;
    }
    const nextL = l > 0.95 ? Math.max(0, l - 0.05) : Math.min(1, l + 0.05);
    const hue2rgb = (p, q, t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    let rr;
    let gg;
    let bb;
    if (s === 0) {
      rr = gg = bb = Math.round(nextL * 255);
    } else {
      const q = nextL < 0.5 ? nextL * (1 + s) : nextL + s - nextL * s;
      const p = 2 * nextL - q;
      rr = Math.round(hue2rgb(p, q, h + 1 / 3) * 255);
      gg = Math.round(hue2rgb(p, q, h) * 255);
      bb = Math.round(hue2rgb(p, q, h - 1 / 3) * 255);
    }
    const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
    return '#' + toHex(rr) + toHex(gg) + toHex(bb);
  }

  function resolveEffectiveBgColor(el) {
    let cur = el;
    let depth = 0;
    while (cur && cur.nodeType === 1 && depth < 14) {
      const raw = getComputedStyle(cur).backgroundColor;
      const parsed = parseCssRgba(raw);
      if (parsed && parsed.a > 0.15) {
        return raw;
      }
      cur = cur.parentElement;
      depth += 1;
    }
    const bodyBg = document.body ? getComputedStyle(document.body).backgroundColor : '';
    const parsedBody = parseCssRgba(bodyBg);
    if (parsedBody && parsedBody.a > 0.15) return bodyBg;
    return 'rgb(38, 36, 35)';
  }

  function getMaskHexForElement(el) {
    const rawBg = resolveEffectiveBgColor(el);
    if (bgColorCache.has(rawBg)) return bgColorCache.get(rawBg);
    const parsed = parseCssRgba(rawBg);
    const hex = parsed ? computeMaskHexFromRgbFallback(parsed.r, parsed.g, parsed.b) : '#33312f';
    bgColorCache.set(rawBg, hex);
    return hex;
  }

  function hasNonEmptyDirectText(el) {
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function isActionNode(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'BUTTON') return true;
    const cls = el.classList;
    return cls.contains('modify')
      || cls.contains('qqmodify')
      || cls.contains('remainDay_text')
      || cls.contains('remainDay_text_green')
      || cls.contains('remainDay_text_grey')
      || cls.contains('MC_Theme_Vanilla')
      || cls.contains('el-button');
  }

  function isAnyPrivacyActive() {
    return !!(currentPrivacy.hideIncome || currentPrivacy.hideComponent || currentPrivacy.hideSensitive);
  }

  function clearElementMark(el) {
    if (!el || !el.classList) return;
    for (const cls of MASK_CLASSES) el.classList.remove(cls);
    el.style.removeProperty('--mcdev-mask-bg');
    el.removeAttribute('data-mcdev-mask-label');
    el.removeAttribute('data-mcdev-mask-suffix');
  }

  function clearAllMarks() {
    for (const el of markedElements) {
      clearElementMark(el);
    }
    markedElements.clear();
  }

  function applyMask(nextSet, el, maskClass, opts) {
    if (!el || el.nodeType !== 1 || isInsideExtensionUI(el)) return;
    nextSet.add(el);
    if (!el.classList.contains(maskClass)) {
      for (const cls of MASK_CLASSES) {
        if (cls !== maskClass) el.classList.remove(cls);
      }
      el.classList.add(maskClass);
    }
    if (opts && opts.label) {
      if (el.getAttribute('data-mcdev-mask-label') !== opts.label) {
        el.setAttribute('data-mcdev-mask-label', opts.label);
      }
    } else if (el.hasAttribute('data-mcdev-mask-label')) {
      el.removeAttribute('data-mcdev-mask-label');
    }
    if (opts && opts.suffix) {
      if (el.getAttribute('data-mcdev-mask-suffix') !== opts.suffix) {
        el.setAttribute('data-mcdev-mask-suffix', opts.suffix);
      }
    } else if (el.hasAttribute('data-mcdev-mask-suffix')) {
      el.removeAttribute('data-mcdev-mask-suffix');
    }
    if (forceRecolor || !el.style.getPropertyValue('--mcdev-mask-bg')) {
      const sampleTarget = (opts && opts.bgAnchor) || el;
      el.style.setProperty('--mcdev-mask-bg', getMaskHexForElement(sampleTarget));
    }
  }

  /* 仅更新静态 CSS 已覆盖元素的实时背景提亮色（保证所有主题 + 原皮 100% 精准提亮 10%） */
  function recolorStaticTargets(nextSet) {
    const selectors = [];
    if (currentPrivacy.hideIncome) {
      selectors.push(
        '.Edit .echarts',
        '.Edit [_echarts_instance_]',
        '.Edit .pieEchart',
        '.box-deposit .depositAmount .money',
        '.top-wrapper .top-item > span:not(.top-item-label)'
      );
    }
    if (currentPrivacy.hideComponent) {
      selectors.push(
        '.nameWrapper .common-text-limit-1',
        '.nameWrapper .bottom',
        '.Edit .compare .itemDataTrace .compare-content .common-text-limit-1',
        '.picked .item-list .item .compare-content .common-text-limit-1'
      );
    }
    if (currentPrivacy.hideSensitive) {
      selectors.push(
        '.navbar .right-menu .menu-item img.img-border',
        '.navbar .right-menu .menu-item .img-border + div > div',
        '.el-dropdown-menu.user-dropdown .dropdown-item img.img-border',
        '.el-dropdown-menu.user-dropdown .title-text > p:first-child',
        '.body .userContent img.developerHeadImg',
        '.el-dialog img.developerHeadImg',
        '.body .userContent .authInfo',
        '.body .userContent .private-email-item > span:first-child',
        '.contribute-container .el-table .table-text.my-text',
        '.contribute-container .el-table .table-text.my-rank',
        '.contribute-container .contribute .contribute-pic img.contribute-img',
        '.contribute-container .contribute .contribute-details',
        '.level_tab_btn > div > p.text',
        '.body .level .level-icon',
        '.body .level .level-disc',
        '.body .level .level-exp',
        '.body .level .el-progress',
        '.body .level .level-notice',
        '.top-wrapper .top-total .top-item > span:not(.top-item-label)',
        '.bottom-wrapper .bottom-item > span:not(.bottom-item-label)',
        '.members .el-table img'
      );
    }
    if (currentPrivacy.hideSensitive || currentPrivacy.hideIncome) {
      selectors.push('.body .userContent .el-col.money');
    }
    if (!selectors.length) return;
    const nodes = document.querySelectorAll(selectors.join(','));
    for (const el of nodes) {
      if (isInsideExtensionUI(el)) continue;
      if (el.matches('.body .userContent .el-col.money') && el.querySelector('.backDeposit')) continue;
      nextSet.add(el);
      if (forceRecolor || !el.style.getPropertyValue('--mcdev-mask-bg')) {
        let bgAnchor = el;
        if (el.tagName === 'IMG' || el.classList.contains('level-icon')) {
          bgAnchor = el.parentElement || el;
        }
        el.style.setProperty('--mcdev-mask-bg', getMaskHexForElement(bgAnchor));
      }
    }
  }

  /* 按表头语义精准扫描全站 ElementUI 表格（自动适配任意列序、动态列与固定列） */
  function scanTables(nextSet) {
    const tables = document.querySelectorAll('.el-table');
    for (const table of tables) {
      if (isInsideExtensionUI(table)) continue;
      const isPublicRank = isPublicRankingTable(table);
      const headerRow = table.querySelector('.el-table__header-wrapper thead tr');
      if (!headerRow) continue;
      const ths = Array.from(headerRow.children).filter((c) => c.tagName === 'TH');
      if (!ths.length) continue;

      const headerLabels = ths.map((th) => cleanLabelText(th.textContent));
      const hasDevAccountCol = headerLabels.some((l) => l === '开发者账号ID' || l === '网易通行证账号');
      const maskedColIndices = new Map();

      headerLabels.forEach((label, idx) => {
        if (!label || label === '操作') return;
        if (currentPrivacy.hideIncome && INCOME_TABLE_LABELS.has(label)) {
          maskedColIndices.set(idx, 'income');
        }
        if (currentPrivacy.hideComponent && !isPublicRank && COMPONENT_TABLE_LABELS.has(label)) {
          maskedColIndices.set(idx, 'component');
        }
        if (currentPrivacy.hideSensitive) {
          if (
            SENSITIVE_TABLE_LABELS.has(label)
            || label.startsWith('成员（')
            || label.startsWith('成员(')
            || (hasDevAccountCol && label === '昵称')
          ) {
            maskedColIndices.set(idx, 'sensitive');
          }
        }
      });

      if (!maskedColIndices.size) continue;

      const bodyRows = table.querySelectorAll(
        '.el-table__body-wrapper tbody tr.el-table__row, .el-table__fixed .el-table__fixed-body-wrapper tbody tr.el-table__row, .el-table__fixed-right .el-table__fixed-body-wrapper tbody tr.el-table__row'
      );
      for (const row of bodyRows) {
        const tds = Array.from(row.children).filter((c) => c.tagName === 'TD');
        for (const [colIdx, kind] of maskedColIndices.entries()) {
          const td = tds[colIdx];
          if (!td) continue;
          const cell = td.querySelector('.cell') || td;
          if (!cell || !cell.textContent || !cell.textContent.trim()) continue;
          if (kind === 'component' && cell.querySelector('.nameWrapper')) {
            continue;
          }
          if (cell.querySelector('button, .MC_Button_Primary, .el-button')) continue;
          applyMask(nextSet, cell, 'mcdev-pmask-cell', { bgAnchor: row });
        }
      }
    }
  }

  /* 按表单字段 label 语义扫描编辑页、详情页、筛选栏与弹窗表单 */
  function scanFormItems(nextSet) {
    if (!currentPrivacy.hideIncome && !currentPrivacy.hideComponent && !currentPrivacy.hideSensitive) return;
    const formItems = document.querySelectorAll('.el-form-item');
    for (const item of formItems) {
      if (isInsideExtensionUI(item)) continue;
      const labelEl = item.querySelector(':scope > .el-form-item__label');
      const contentEl = item.querySelector(':scope > .el-form-item__content');
      if (!labelEl || !contentEl) continue;

      const label = cleanLabelText(labelEl.textContent);
      if (!label) continue;

      const matchIncome = currentPrivacy.hideIncome && INCOME_FORM_LABELS.has(label);
      const matchComponent = currentPrivacy.hideComponent && COMPONENT_FORM_LABELS.has(label);
      const matchSensitive = currentPrivacy.hideSensitive && SENSITIVE_FORM_LABELS.has(label);
      if (!matchIncome && !matchComponent && !matchSensitive) continue;

      const inputs = contentEl.querySelectorAll('.el-input, .el-textarea');
      if (inputs.length) {
        for (const box of inputs) {
          const field = box.querySelector('input, textarea');
          if (!field) continue;
          if (String(field.value || '').trim().length > 0) {
            applyMask(nextSet, box, 'mcdev-pmask-input', { bgAnchor: field });
          }
        }
        continue;
      }

      const mediaBoxes = contentEl.querySelectorAll('.avatar-uploader, .Up, .box-up');
      if (mediaBoxes.length && matchSensitive) {
        for (const mbox of mediaBoxes) {
          if (mbox.querySelector('img')) {
            applyMask(nextSet, mbox, 'mcdev-pmask-media', { bgAnchor: mbox });
          }
        }
        continue;
      }

      if (contentEl.querySelector('button, .el-button, .MC_Button_Primary, .el-radio-group, .el-checkbox-group')) {
        continue;
      }

      const rawText = (contentEl.textContent || '').trim();
      if (!rawText) continue;

      const singleChild = contentEl.children.length === 1 ? contentEl.children[0] : null;
      if (singleChild && (singleChild.tagName === 'P' || singleChild.tagName === 'SPAN' || singleChild.tagName === 'DIV')) {
        applyMask(nextSet, singleChild, 'mcdev-pmask-inline', { bgAnchor: contentEl });
      } else {
        applyMask(nextSet, contentEl, 'mcdev-pmask-col-value', { bgAnchor: contentEl });
      }
    }
  }

  /* 扫描账号管理页（.body .userContent）与顶栏 UserInfo 弹窗中的逐行个人资料 */
  function scanAccountRows(nextSet) {
    if (!currentPrivacy.hideSensitive && !currentPrivacy.hideIncome) return;
    const rows = document.querySelectorAll('.body .userContent .el-row, .el-dialog .el-row');
    for (const row of rows) {
      if (isInsideExtensionUI(row)) continue;
      if (row.closest('.el-form')) continue;
      const cols = Array.from(row.children).filter((c) => c.classList && c.classList.contains('el-col'));
      if (cols.length < 2) continue;

      const labelCol = cols[0];
      const valueCol = cols[1];
      const rawLabel = cleanLabelText(labelCol.textContent);
      if (!rawLabel) continue;

      const matchSensitive = currentPrivacy.hideSensitive && SENSITIVE_ROW_LABELS.has(rawLabel);
      const matchIncome = currentPrivacy.hideIncome && SENSITIVE_INCOME_ROW_LABELS.has(rawLabel);
      if (!matchSensitive && !matchIncome) continue;

      if (rawLabel === '绑定消息同步邮箱') {
        const emailSpans = valueCol.querySelectorAll('.private-email-item > span:first-child');
        for (const sp of emailSpans) {
          applyMask(nextSet, sp, 'mcdev-pmask-inline', { bgAnchor: valueCol });
        }
        continue;
      }

      if (rawLabel === '开发者信息') {
        const authBox = valueCol.querySelector('.authInfo');
        if (authBox) applyMask(nextSet, authBox, 'mcdev-pmask-block', { bgAnchor: authBox });
        continue;
      }

      if (rawLabel === '主页地址') {
        const urlSpan = valueCol.querySelector('.modify');
        if (urlSpan && urlSpan.textContent.trim()) {
          applyMask(nextSet, urlSpan, 'mcdev-pmask-inline', { bgAnchor: valueCol });
        }
        continue;
      }

      if (valueCol.querySelector('.el-input, .el-select')) {
        const inputs = valueCol.querySelectorAll('.el-input');
        for (const box of inputs) {
          const inp = box.querySelector('input');
          if (inp && String(inp.value || '').trim()) {
            applyMask(nextSet, box, 'mcdev-pmask-input', { bgAnchor: inp });
          }
        }
        continue;
      }

      if (hasNonEmptyDirectText(valueCol)) {
        applyMask(nextSet, valueCol, 'mcdev-pmask-col-value', { bgAnchor: valueCol });
        continue;
      }

      const firstValueChild = Array.from(valueCol.children).find(
        (child) => !isActionNode(child) && (child.textContent || '').trim().length > 0
      );
      if (firstValueChild) {
        applyMask(nextSet, firstValueChild, 'mcdev-pmask-inline', { bgAnchor: valueCol });
      }
    }
  }

  /* 扫描结算详情弹窗、单作品总收益、删除弹窗与单作品标题等特殊文本区 */
  function scanSpecialBlocks(nextSet) {
    // 1. 收益结算弹窗 .applyForm .msg-items p
    if (currentPrivacy.hideIncome || currentPrivacy.hideSensitive) {
      const msgParagraphs = document.querySelectorAll('.applyForm .msg-items p');
      for (const p of msgParagraphs) {
        if (isInsideExtensionUI(p)) continue;
        const text = (p.textContent || '').trim();
        const hitIncome = currentPrivacy.hideIncome && INCOME_KV_PREFIXES.find((pre) => text.startsWith(pre));
        const hitSensitive = currentPrivacy.hideSensitive && SENSITIVE_KV_PREFIXES.find((pre) => text.startsWith(pre));
        const matchedPrefix = hitSensitive || hitIncome;
        if (matchedPrefix) {
          applyMask(nextSet, p, 'mcdev-pmask-kv', { label: matchedPrefix, bgAnchor: p });
        }
      }
    }

    // 2. 单作品收益统计页右侧「总收益：钻石 xxx 绿宝石 xxx」
    if (currentPrivacy.hideIncome || currentPrivacy.hideSensitive) {
      const totalCols = document.querySelectorAll('.app-main .el-col[align="right"] > div');
      for (const div of totalCols) {
        if (isInsideExtensionUI(div)) continue;
        const text = (div.textContent || '').trim();
        if (text.startsWith('总收益：') || text.startsWith('总收益:')) {
          const prefix = text.startsWith('总收益：') ? '总收益：' : '总收益:';
          applyMask(nextSet, div, 'mcdev-pmask-kv', { label: prefix, bgAnchor: div });
        }
      }
    }

    // 3. 单作品收益统计页标题「{组件名} 收益统计」
    if (currentPrivacy.hideComponent) {
      const headings = document.querySelectorAll('.app-main .has-hr h2');
      for (const h2 of headings) {
        if (isInsideExtensionUI(h2)) continue;
        const text = (h2.textContent || '').trim();
        if (text.endsWith('收益统计') && text.length > 4) {
          applyMask(nextSet, h2, 'mcdev-pmask-suffix', { suffix: '收益统计', bgAnchor: h2 });
        }
      }
    }

    // 4. 删除组件确认弹窗「您将删除：{组件名}」
    if (currentPrivacy.hideComponent) {
      const delPs = document.querySelectorAll('.msg-server .msg-items p');
      for (const p of delPs) {
        if (isInsideExtensionUI(p)) continue;
        const text = (p.textContent || '').trim();
        const hit = COMPONENT_KV_PREFIXES.find((pre) => text.startsWith(pre));
        if (hit) {
          applyMask(nextSet, p, 'mcdev-pmask-kv', { label: hit, bgAnchor: p });
        }
      }
    }

    // 5. 收益详情弹窗（IncomesDetail）中的现金收益、实际收益与开发者分成在隐藏敏感资料时一并遮盖
    if (currentPrivacy.hideSensitive) {
      const topItems = document.querySelectorAll('.top-wrapper .top-item');
      for (const li of topItems) {
        if (isInsideExtensionUI(li)) continue;
        const labelEl = li.querySelector('.top-item-label');
        const valEl = Array.from(li.children).find((c) => c.tagName === 'SPAN' && !c.classList.contains('top-item-label'));
        if (!labelEl || !valEl) continue;
        const labelText = cleanLabelText(labelEl.textContent);
        if (labelText === '现金收益' || labelText === '实际收益' || labelText === '开发者分成') {
          applyMask(nextSet, valEl, 'mcdev-pmask-inline', { bgAnchor: li });
        }
      }
    }
  }

  function runScanNow() {
    rafId = 0;
    if (!isAnyPrivacyActive()) {
      clearAllMarks();
      forceRecolor = false;
      return;
    }

    const nextSet = new Set();
    recolorStaticTargets(nextSet);
    scanTables(nextSet);
    scanFormItems(nextSet);
    scanAccountRows(nextSet);
    scanSpecialBlocks(nextSet);

    for (const oldEl of markedElements) {
      if (!nextSet.has(oldEl) || !oldEl.isConnected) {
        clearElementMark(oldEl);
        markedElements.delete(oldEl);
      }
    }
    for (const el of nextSet) {
      markedElements.add(el);
    }
    forceRecolor = false;
  }

  function scheduleScan(recolor) {
    if (recolor) {
      forceRecolor = true;
      bgColorCache.clear();
    }
    if (rafId) return;
    let executedSync = false;
    const id = requestAnimationFrame(() => {
      executedSync = true;
      rafId = 0;
      runScanNow();
    });
    if (!executedSync) rafId = id;
  }

  function startObservers() {
    if (!domObserver && document.body) {
      domObserver = new MutationObserver((mutations) => {
        if (!isAnyPrivacyActive()) return;
        for (const m of mutations) {
          if (m.target && isInsideExtensionUI(m.target)) continue;
          scheduleScan(false);
          return;
        }
      });
      domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    if (!rootObserver && document.documentElement) {
      rootObserver = new MutationObserver(() => {
        if (!isAnyPrivacyActive()) return;
        scheduleScan(true);
      });
      rootObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: [
          'data-mcdev-enabled',
          'data-mcdev-theme',
          'data-mcdev-scheme',
          'data-mcdev-privacy-income',
          'data-mcdev-privacy-component',
          'data-mcdev-privacy-sensitive',
          'style'
        ]
      });
    }
  }

  function stopObservers() {
    if (domObserver) {
      domObserver.disconnect();
      domObserver = null;
    }
  }

  function onInputChange(event) {
    if (!isAnyPrivacyActive()) return;
    if (event.target && isInsideExtensionUI(event.target)) return;
    if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) {
      scheduleScan(false);
    }
  }

  function sync(settings) {
    const raw = (settings && settings.privacy) ? settings.privacy : {};
    currentPrivacy = {
      hideIncome: raw.hideIncome === true,
      hideComponent: raw.hideComponent === true,
      hideSensitive: raw.hideSensitive === true
    };
    bgColorCache.clear();

    if (isAnyPrivacyActive()) {
      startObservers();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      forceRecolor = true;
      runScanNow();
    } else {
      stopObservers();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clearAllMarks();
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('input', onInputChange, true);
    document.addEventListener('change', onInputChange, true);
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', () => {
        if (isAnyPrivacyActive()) scheduleScan(true);
      });
    }
  }

  globalScope.MCDEV_PRIVACY = {
    sync,
    refresh() {
      if (isAnyPrivacyActive()) scheduleScan(true);
    },
    _computeMaskHexFromRgb: computeMaskHexFromRgbFallback
  };
})(localScope);

  const core = localScope.MCDEV_OREUI;
  const pickerLib = localScope.MCDEV_COLOR_PICKER;
  const privacyLib = localScope.MCDEV_PRIVACY;
  const PRIVACY_ITEMS = [
    { key: 'hideIncome', label: '隐藏收益数据', title: '纯色块遮盖首页收益、下载及收益/数据分析指标' },
    { key: 'hideComponent', label: '隐藏组件信息', title: '纯色块遮盖组件名称、组件 ID 与模组码等标识' },
    { key: 'hideSensitive', label: '隐藏敏感资料', title: '纯色块遮盖开发者头像、个人姓名、总收益、银行卡号等敏感资料' }
  ];
  let noticeTimer = null;
  let pendingUninstallId = null;
  let expandedDescId = null;
  let lastWriteTs = 0;
  let isCustomPickerOpen = false;
  let pickerInstance = null;

  /* 统一信封存储：用 JSON 字符串双写 localStorage 与 GM_setValue，按单调时间戳取最新值，彻底根治手机端异步落盘滞后导致的卸载反弹。 */
  function parseEnvelope(raw) {
    if (raw == null) return null;
    let obj = raw;
    if (typeof obj === 'string') {
      try {
        obj = JSON.parse(obj);
      } catch (_) {
        return null;
      }
    }
    if (!obj || typeof obj !== 'object') return null;
    if (obj.__mcdevEnv === 1 && typeof obj.updatedAt === 'number' && 'data' in obj) {
      return { updatedAt: obj.updatedAt, data: obj.data, isEnvelope: true };
    }
    return { updatedAt: 0, data: obj, isEnvelope: false };
  }

  function readVersionedStore(gmKey, lsKey) {
    let gmEnv = null;
    let lsEnv = null;
    try {
      if (typeof GM_getValue === 'function') {
        gmEnv = parseEnvelope(GM_getValue(gmKey, null));
      }
    } catch (_) {}
    try {
      lsEnv = parseEnvelope(localStorage.getItem(lsKey));
    } catch (_) {}

    if (!gmEnv && !lsEnv) return null;
    let chosen = gmEnv || lsEnv;
    if (gmEnv && lsEnv) {
      if (lsEnv.updatedAt > gmEnv.updatedAt) chosen = lsEnv;
      else if (gmEnv.updatedAt > lsEnv.updatedAt) chosen = gmEnv;
      else if (lsEnv.isEnvelope && !gmEnv.isEnvelope) chosen = lsEnv;
    }

    if (chosen.updatedAt > lastWriteTs) lastWriteTs = chosen.updatedAt;
    const serialized = JSON.stringify({ __mcdevEnv: 1, updatedAt: chosen.updatedAt || Date.now(), data: chosen.data });
    if (!lsEnv || lsEnv.updatedAt < chosen.updatedAt || !lsEnv.isEnvelope) {
      try { localStorage.setItem(lsKey, serialized); } catch (_) {}
    }
    if (!gmEnv || gmEnv.updatedAt < chosen.updatedAt || !gmEnv.isEnvelope) {
      try { if (typeof GM_setValue === 'function') GM_setValue(gmKey, serialized); } catch (_) {}
    }
    return chosen.data;
  }

  function writeVersionedStore(gmKey, lsKey, data) {
    const now = Date.now();
    lastWriteTs = now > lastWriteTs ? now : lastWriteTs + 1;
    const serialized = JSON.stringify({ __mcdevEnv: 1, updatedAt: lastWriteTs, data });
    try { localStorage.setItem(lsKey, serialized); } catch (_) {}
    try {
      if (typeof GM_setValue === 'function') GM_setValue(gmKey, serialized);
    } catch (_) {}
  }

  function readStoredPacks() {
    const raw = readVersionedStore(core.PACKS_STORAGE_KEY, core.PACKS_CACHE_KEY);
    return core.setInstalledPacks(Array.isArray(raw) ? raw : []);
  }

  function writeStoredPacks(packs) {
    const clean = core.setInstalledPacks(packs);
    writeVersionedStore(core.PACKS_STORAGE_KEY, core.PACKS_CACHE_KEY, clean);
    return clean;
  }

  function readStoredSettings() {
    const raw = readVersionedStore(core.STORAGE_KEY, core.LOCAL_CACHE_KEY);
    return core.normalizeSettings(raw && typeof raw === 'object' ? raw : null);
  }

  function writeStoredSettings(settings) {
    writeVersionedStore(core.STORAGE_KEY, core.LOCAL_CACHE_KEY, settings);
  }

  function injectStyleSheet() {
    if (!document.getElementById(STYLE_ID)) {
      const styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      styleEl.textContent = ALL_CSS;
      const target = document.head || document.documentElement;
      if (target) target.appendChild(styleEl);
    }
    if (document.documentElement && document.documentElement.dataset.mcdevWoodAssetsReady !== '1') {
      document.documentElement.style.setProperty('--mcdev-wood-cartoon-tex', `url("${WOOD_TEX_URI}")`);
      document.documentElement.dataset.mcdevWoodAssetsReady = '1';
    }
  }

  /* 首帧立即注入基础样式、预装/自制主题包并应用主题，避免闪烁。 */
  readStoredPacks();
  let currentSettings = readStoredSettings();
  injectStyleSheet();
  core.applyThemeToRoot(document.documentElement, currentSettings);

  function showPanelNotice(root, message, isError) {
    const notice = root && root.querySelector('.mcdev-sw-notice');
    if (!notice) return;
    notice.textContent = message;
    notice.className = 'mcdev-sw-notice is-visible' + (isError ? ' is-error' : '');
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove('is-visible'), 3200);
  }

  function handleImportPackFile(root, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const pack = core.validateAndNormalizePack(parsed);
        const nextPacks = core.getInstalledPacks().filter((p) => p.id !== pack.id);
        nextPacks.push(pack);
        writeStoredPacks(nextPacks);
        const nextUninstalled = (currentSettings.uninstalledBuiltinIds || []).filter((id) => id !== pack.id);
        persistSettings({ enabled: true, theme: pack.id, uninstalledBuiltinIds: nextUninstalled });
        showPanelNotice(root, '已安装并切换：' + pack.name, false);
      } catch (err) {
        showPanelNotice(root, '导入失败：' + (err && err.message ? err.message : 'JSON 格式无效'), true);
      }
    };
    reader.onerror = () => showPanelNotice(root, '读取主题文件失败', true);
    reader.readAsText(file, 'utf-8');
  }

  function openUninstallConfirm(root, themeId) {
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;
    pendingUninstallId = themeId;
    const box = root && root.querySelector('.mcdev-sw-confirm');
    const textEl = root && root.querySelector('.mcdev-sw-confirm-text');
    if (!box || !textEl) return;
    const sub = core.REMOVABLE_BUILTIN_IDS.includes(themeId)
      ? '卸载后可随时点击“恢复预装”找回'
      : '卸载后需重新导入主题文件';
    textEl.textContent = '确认卸载「' + meta.name + '」吗？';
    const subEl = document.createElement('span');
    subEl.className = 'mcdev-sw-confirm-sub';
    subEl.textContent = sub;
    textEl.appendChild(subEl);
    box.classList.add('is-open');
  }

  function closeUninstallConfirm(root) {
    pendingUninstallId = null;
    const box = root && root.querySelector('.mcdev-sw-confirm');
    if (box) box.classList.remove('is-open');
  }

  function handleUninstallTheme(root, themeId) {
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;
    writeStoredPacks(core.getInstalledPacks().filter((p) => p.id !== themeId));
    const nextUninstalled = new Set(currentSettings.uninstalledBuiltinIds || []);
    if (core.REMOVABLE_BUILTIN_IDS.includes(themeId)) nextUninstalled.add(themeId);
    const patch = { uninstalledBuiltinIds: [...nextUninstalled] };
    if (expandedDescId === themeId) expandedDescId = null;
    if (currentSettings.theme === themeId) {
      patch.theme = core.DEFAULT_SETTINGS.theme;
      patch.enabled = true;
    }
    persistSettings(patch);
    showPanelNotice(root, '已卸载主题：' + meta.name, false);
  }

  function getActiveThemeMeta(settings) {
    const { map } = core.getActiveThemeRegistry(settings);
    if (!settings.enabled || settings.theme === 'original') return map.original;
    return map[settings.theme] || map.oreui || map.original;
  }

  function getTriggerLabel(settings) {
    const meta = getActiveThemeMeta(settings);
    return meta ? meta.shortName : '方块世界';
  }

  /* 与扩展 Popup 完全同款的程序动态迷你界面缩略图生成器 */
  function buildMiniPreview(preview, accentHex, isTrigger) {
    const box = document.createElement('span');
    box.className = 'mcdev-sw-mini' + (isTrigger ? ' is-trigger' : '');

    const head = document.createElement('span');
    head.className = 'mp-head';
    head.style.backgroundColor = preview.header;

    const side = document.createElement('span');
    side.className = 'mp-side';
    side.style.backgroundColor = preview.sidebar;

    const main = document.createElement('span');
    main.className = 'mp-main';
    main.style.backgroundColor = preview.canvas;

    const card = document.createElement('span');
    card.className = 'mp-card';
    card.style.backgroundColor = preview.surface || preview.card;

    const btn = document.createElement('span');
    btn.className = 'mp-btn';
    btn.style.backgroundColor = accentHex || preview.accent;

    card.appendChild(btn);
    main.appendChild(card);
    box.appendChild(head);
    box.appendChild(side);
    box.appendChild(main);
    return box;
  }

  function updateTriggerPreview(root, settings) {
    const slot = root && root.querySelector('.mcdev-sw-trigger-icon');
    if (!slot) return;
    const meta = getActiveThemeMeta(settings);
    if (!meta || !meta.preview) return;
    const accentHex = core.getThemeAccent(settings, meta.id);
    slot.textContent = '';
    slot.appendChild(buildMiniPreview(meta.preview, accentHex, true));
  }

  function buildOptionRow(meta, active) {
    const isDescOpen = expandedDescId === meta.id;
    const item = document.createElement('div');
    item.className = 'mcdev-sw-item' + (isDescOpen ? ' is-desc-open' : '');

    const row = document.createElement('div');
    row.className = 'mcdev-sw-option-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mcdev-sw-option' + (active ? ' is-active' : '');
    btn.dataset.themeId = meta.id;

    const left = document.createElement('span');
    left.className = 'mcdev-sw-option-left';

    const accentColor = core.getThemeAccent(currentSettings, meta.id);
    const mini = buildMiniPreview(meta.preview, accentColor, false);

    const text = document.createElement('span');
    text.textContent = meta.name;

    left.appendChild(mini);
    left.appendChild(text);
    btn.appendChild(left);
    row.appendChild(btn);

    if (meta.removable) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'mcdev-sw-remove';
      del.dataset.removeThemeId = meta.id;
      del.title = '卸载「' + meta.name + '」';
      del.textContent = '×';
      row.appendChild(del);
    }

    const descBtn = document.createElement('button');
    descBtn.type = 'button';
    descBtn.className = 'mcdev-sw-desc-toggle' + (isDescOpen ? ' is-open' : '');
    descBtn.dataset.descThemeId = meta.id;
    descBtn.title = isDescOpen ? '收起主题描述' : '查看主题描述';
    descBtn.setAttribute('aria-expanded', isDescOpen ? 'true' : 'false');
    descBtn.textContent = '▾';
    row.appendChild(descBtn);

    item.appendChild(row);

    const descPanel = document.createElement('div');
    descPanel.className = 'mcdev-sw-desc-panel';
    const descText = document.createElement('div');
    descText.textContent = meta.description || '用户导入的自定义主题包。';
    descPanel.appendChild(descText);

    const metaParts = [];
    if (meta.version) metaParts.push('v' + meta.version);
    if (meta.author) metaParts.push(meta.author);
    if (metaParts.length > 0) {
      const metaEl = document.createElement('div');
      metaEl.className = 'mcdev-sw-desc-meta';
      metaEl.textContent = metaParts.join(' · ');
      descPanel.appendChild(metaEl);
    }
    item.appendChild(descPanel);

    return item;
  }

  function ensurePanelPicker(root, initialHex) {
    if (!pickerLib || !root) return;
    const slot = root.querySelector('.mcdev-sw-picker-slot');
    if (!slot) return;
    if (!pickerInstance) {
      pickerInstance = pickerLib.createColorPicker({
        initialHex,
        onChange(hex) {
          const tid = currentSettings.theme;
          const { map } = core.getActiveThemeRegistry(currentSettings);
          if (map[tid]?.customizable) {
            persistSettings({ customColors: { [tid]: hex } });
          }
        }
      });
      slot.textContent = '';
      slot.appendChild(pickerInstance.el);
    } else {
      pickerInstance.setHex(initialHex);
    }
  }

  function renderAccentSection(root) {
    const box = root.querySelector('.mcdev-sw-accent');
    const panel = root.querySelector('.mcdev-sw-panel');
    if (!box) return;
    const activeTheme = currentSettings.enabled ? currentSettings.theme : 'original';
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[activeTheme];
    const showAccent = !!(meta && meta.customizable);
    box.classList.toggle('is-visible', showAccent);
    if (!showAccent) {
      isCustomPickerOpen = false;
      const slot = box.querySelector('.mcdev-sw-picker-slot');
      if (slot) slot.classList.remove('is-open');
      if (panel) panel.classList.remove('is-picker-open');
      return;
    }

    const currentHex = currentSettings.customColors[activeTheme];
    const defaultHex = core.DEFAULT_CUSTOM_COLORS[activeTheme];
    const resetBtn = box.querySelector('.mcdev-sw-accent-reset');
    if (resetBtn) resetBtn.classList.toggle('is-default', currentHex === defaultHex);

    const row = box.querySelector('.mcdev-sw-accent-row');
    if (!row) return;
    row.textContent = '';

    const pickerBtn = document.createElement('button');
    pickerBtn.type = 'button';
    pickerBtn.className = 'mcdev-sw-color-picker' + (isCustomPickerOpen ? ' is-open' : '');
    pickerBtn.title = isCustomPickerOpen ? '收起调色板' : '打开自定义调色板';

    const left = document.createElement('span');
    left.className = 'mcdev-sw-color-picker-left';
    const swatch = document.createElement('span');
    swatch.className = 'mcdev-sw-color-swatch';
    swatch.style.backgroundColor = currentHex;
    const hexLabel = document.createElement('span');
    hexLabel.className = 'mcdev-sw-color-hex';
    hexLabel.textContent = currentHex.toUpperCase();
    left.appendChild(swatch);
    left.appendChild(hexLabel);

    const caret = document.createElement('span');
    caret.className = 'mcdev-sw-color-caret';
    caret.textContent = isCustomPickerOpen ? '收起 ▴' : '调色板 ▾';

    pickerBtn.appendChild(left);
    pickerBtn.appendChild(caret);
    row.appendChild(pickerBtn);

    const slot = box.querySelector('.mcdev-sw-picker-slot');
    if (slot) {
      slot.classList.toggle('is-open', isCustomPickerOpen);
      if (isCustomPickerOpen) ensurePanelPicker(root, currentHex);
    }
    if (panel) panel.classList.toggle('is-picker-open', isCustomPickerOpen);
  }

  function renderSwitcherContent(root) {
    updateTriggerPreview(root, currentSettings);
    const triggerLabel = root.querySelector('.mcdev-sw-label');
    if (triggerLabel) triggerLabel.textContent = getTriggerLabel(currentSettings);

    const enableCheckbox = root.querySelector('.mcdev-sw-enable-input');
    if (enableCheckbox) enableCheckbox.checked = currentSettings.enabled;

    const listEl = root.querySelector('.mcdev-sw-list');
    if (!listEl) return;
    listEl.textContent = '';

    const { map, order } = core.getActiveThemeRegistry(currentSettings);
    for (const id of order) {
      const meta = map[id];
      const isActive = (!currentSettings.enabled && id === 'original')
        || (currentSettings.enabled && currentSettings.theme === id);
      listEl.appendChild(buildOptionRow(meta, isActive));
    }

    const restoreBtn = root.querySelector('.mcdev-sw-restore');
    if (restoreBtn) {
      restoreBtn.classList.toggle('is-visible', (currentSettings.uninstalledBuiltinIds || []).length > 0);
    }

    renderAccentSection(root);
    renderPrivacySection(root);
    root.classList.toggle('is-hidden', !currentSettings.showTopSwitcher);
  }

  function renderPrivacySection(root) {
    const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
    const activeCount = (p.hideIncome ? 1 : 0) + (p.hideComponent ? 1 : 0) + (p.hideSensitive ? 1 : 0);
    const dot = root.querySelector('.mcdev-sw-privacy-dot');
    if (dot) {
      dot.classList.toggle('is-active', activeCount > 0);
      dot.title = activeCount > 0 ? '隐私防护已开启（' + activeCount + '/3）' : '';
    }
    const allBtn = root.querySelector('.mcdev-sw-privacy-all');
    if (allBtn) {
      allBtn.textContent = activeCount > 0 ? '全部关闭' : '一键全开';
      allBtn.classList.toggle('is-active', activeCount > 0);
    }
    const inputs = root.querySelectorAll('.mcdev-sw-privacy-input');
    for (const inp of inputs) {
      const key = inp.dataset.privacyKey;
      if (key) inp.checked = !!p[key];
    }
  }

  function createSwitcherElement() {
    const root = document.createElement('div');
    root.id = SWITCHER_ID;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'mcdev-sw-trigger';
    trigger.title = '切换界面主题风格';

    const iconSlot = document.createElement('span');
    iconSlot.className = 'mcdev-sw-trigger-icon';
    iconSlot.style.display = 'inline-flex';
    iconSlot.style.alignItems = 'center';
    const label = document.createElement('span');
    label.className = 'mcdev-sw-label';
    const privacyDot = document.createElement('span');
    privacyDot.className = 'mcdev-sw-privacy-dot';
    privacyDot.setAttribute('aria-hidden', 'true');
    const caret = document.createElement('span');
    caret.className = 'mcdev-sw-caret';
    caret.textContent = '▾';
    trigger.appendChild(iconSlot);
    trigger.appendChild(label);
    trigger.appendChild(privacyDot);
    trigger.appendChild(caret);

    const panel = document.createElement('div');
    panel.className = 'mcdev-sw-panel';

    const head = document.createElement('div');
    head.className = 'mcdev-sw-head';
    const title = document.createElement('span');
    title.className = 'mcdev-sw-title';
    title.textContent = '界面主题';

    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'mcdev-sw-toggle';
    const enableInput = document.createElement('input');
    enableInput.type = 'checkbox';
    enableInput.className = 'mcdev-sw-enable-input';
    const toggleText = document.createElement('span');
    toggleText.textContent = '启用美化';
    toggleLabel.appendChild(enableInput);
    toggleLabel.appendChild(toggleText);
    head.appendChild(title);
    head.appendChild(toggleLabel);

    const list = document.createElement('div');
    list.className = 'mcdev-sw-list';

    const accentBox = document.createElement('div');
    accentBox.className = 'mcdev-sw-accent';
    const accentHead = document.createElement('div');
    accentHead.className = 'mcdev-sw-accent-head';
    const accentLabel = document.createElement('span');
    accentLabel.className = 'mcdev-sw-accent-label';
    accentLabel.textContent = '主题色';
    const accentReset = document.createElement('button');
    accentReset.type = 'button';
    accentReset.className = 'mcdev-sw-accent-reset';
    accentReset.textContent = '默认';
    accentHead.appendChild(accentLabel);
    accentHead.appendChild(accentReset);
    const accentRow = document.createElement('div');
    accentRow.className = 'mcdev-sw-accent-row';
    const pickerSlot = document.createElement('div');
    pickerSlot.className = 'mcdev-sw-picker-slot';
    accentBox.appendChild(accentHead);
    accentBox.appendChild(accentRow);
    accentBox.appendChild(pickerSlot);

    const privacyBox = document.createElement('div');
    privacyBox.className = 'mcdev-sw-privacy';
    const privacyHead = document.createElement('div');
    privacyHead.className = 'mcdev-sw-privacy-head';
    const privacyTitle = document.createElement('span');
    privacyTitle.className = 'mcdev-sw-privacy-title';
    privacyTitle.textContent = '隐私防护';
    const privacyAllBtn = document.createElement('button');
    privacyAllBtn.type = 'button';
    privacyAllBtn.className = 'mcdev-sw-privacy-all';
    privacyAllBtn.textContent = '一键全开';
    privacyHead.appendChild(privacyTitle);
    privacyHead.appendChild(privacyAllBtn);

    const privacyList = document.createElement('div');
    privacyList.className = 'mcdev-sw-privacy-list';
    for (const item of PRIVACY_ITEMS) {
      const row = document.createElement('label');
      row.className = 'mcdev-sw-privacy-row';
      row.title = item.title;

      const textSpan = document.createElement('span');
      textSpan.className = 'mcdev-sw-privacy-label';
      textSpan.textContent = item.label;

      const sw = document.createElement('span');
      sw.className = 'mcdev-sw-mini-switch';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'mcdev-sw-privacy-input';
      cb.dataset.privacyKey = item.key;
      cb.addEventListener('change', () => {
        persistSettings({ privacy: { [item.key]: cb.checked } });
      });
      const track = document.createElement('span');
      track.className = 'mcdev-sw-mini-track';
      const thumb = document.createElement('span');
      thumb.className = 'mcdev-sw-mini-thumb';
      track.appendChild(thumb);
      sw.appendChild(cb);
      sw.appendChild(track);

      row.appendChild(textSpan);
      row.appendChild(sw);
      privacyList.appendChild(row);
    }
    privacyBox.appendChild(privacyHead);
    privacyBox.appendChild(privacyList);

    const foot = document.createElement('div');
    foot.className = 'mcdev-sw-pack-actions';
    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'mcdev-sw-import';
    importBtn.textContent = '+ 导入主题';
    const restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.className = 'mcdev-sw-restore';
    restoreBtn.textContent = '恢复预装';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,.mcdev-theme.json,application/json';
    fileInput.className = 'mcdev-sw-file-input';
    fileInput.addEventListener('click', (event) => event.stopPropagation());
    fileInput.addEventListener('change', (event) => {
      event.stopPropagation();
      const file = event.target.files && event.target.files[0];
      if (file) handleImportPackFile(root, file);
      event.target.value = '';
    });
    foot.appendChild(importBtn);
    foot.appendChild(restoreBtn);
    foot.appendChild(fileInput);

    const confirmBox = document.createElement('div');
    confirmBox.className = 'mcdev-sw-confirm';
    const confirmText = document.createElement('div');
    confirmText.className = 'mcdev-sw-confirm-text';
    const confirmActions = document.createElement('div');
    confirmActions.className = 'mcdev-sw-confirm-actions';
    const confirmCancel = document.createElement('button');
    confirmCancel.type = 'button';
    confirmCancel.className = 'mcdev-sw-confirm-cancel';
    confirmCancel.textContent = '取消';
    const confirmOk = document.createElement('button');
    confirmOk.type = 'button';
    confirmOk.className = 'mcdev-sw-confirm-ok';
    confirmOk.textContent = '确认卸载';
    confirmActions.appendChild(confirmCancel);
    confirmActions.appendChild(confirmOk);
    confirmBox.appendChild(confirmText);
    confirmBox.appendChild(confirmActions);

    const notice = document.createElement('div');
    notice.className = 'mcdev-sw-notice';

    panel.appendChild(head);
    panel.appendChild(list);
    panel.appendChild(accentBox);
    panel.appendChild(privacyBox);
    panel.appendChild(foot);
    panel.appendChild(confirmBox);
    panel.appendChild(notice);
    root.appendChild(trigger);
    root.appendChild(panel);

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      closeUninstallConfirm(root);
      expandedDescId = null;
      renderSwitcherContent(root);
      root.classList.toggle('is-open');
    });

    panel.addEventListener('click', (event) => {
      event.stopPropagation();
      const descBtn = event.target.closest('.mcdev-sw-desc-toggle');
      if (descBtn && descBtn.dataset.descThemeId) {
        const tid = descBtn.dataset.descThemeId;
        expandedDescId = expandedDescId === tid ? null : tid;
        renderSwitcherContent(root);
        if (expandedDescId) {
          const openEl = root.querySelector('.mcdev-sw-item.is-desc-open');
          if (openEl && typeof openEl.scrollIntoView === 'function') openEl.scrollIntoView({ block: 'nearest' });
        }
        return;
      }
      if (event.target.closest('.mcdev-sw-confirm-cancel')) {
        closeUninstallConfirm(root);
        return;
      }
      if (event.target.closest('.mcdev-sw-confirm-ok')) {
        const targetId = pendingUninstallId;
        closeUninstallConfirm(root);
        if (targetId) handleUninstallTheme(root, targetId);
        return;
      }
      const removeBtn = event.target.closest('.mcdev-sw-remove');
      if (removeBtn && removeBtn.dataset.removeThemeId) {
        openUninstallConfirm(root, removeBtn.dataset.removeThemeId);
        return;
      }
      const optionBtn = event.target.closest('.mcdev-sw-option');
      if (optionBtn && optionBtn.dataset.themeId) {
        closeUninstallConfirm(root);
        const nextId = optionBtn.dataset.themeId;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        persistSettings({ enabled: true, theme: nextId });
        if (!map[nextId]?.customizable) root.classList.remove('is-open');
        return;
      }
      const colorDot = event.target.closest('.mcdev-sw-color-dot');
      if (colorDot && colorDot.dataset.accentHex) {
        const tid = currentSettings.theme;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        if (map[tid]?.customizable) persistSettings({ customColors: { [tid]: colorDot.dataset.accentHex } });
        return;
      }
      if (event.target.closest('.mcdev-sw-color-picker')) {
        isCustomPickerOpen = !isCustomPickerOpen;
        renderAccentSection(root);
        return;
      }
      if (event.target.closest('.mcdev-sw-accent-reset')) {
        const tid = currentSettings.theme;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        if (map[tid]?.customizable) persistSettings({ customColors: { [tid]: core.DEFAULT_CUSTOM_COLORS[tid] } });
        return;
      }
      if (event.target.closest('.mcdev-sw-privacy-all')) {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        const nextVal = !(p.hideIncome || p.hideComponent || p.hideSensitive);
        persistSettings({
          privacy: {
            hideIncome: nextVal,
            hideComponent: nextVal,
            hideSensitive: nextVal
          }
        });
        return;
      }
      if (event.target.closest('.mcdev-sw-import')) {
        fileInput.click();
        return;
      }
      if (event.target.closest('.mcdev-sw-restore')) {
        persistSettings({ uninstalledBuiltinIds: [] });
        showPanelNotice(root, '已恢复内置主题包', false);
      }
    });

    enableInput.addEventListener('change', () => {
      persistSettings({ enabled: enableInput.checked });
    });

    renderSwitcherContent(root);
    return root;
  }

  function ensureSwitcherMounted() {
    const rightMenu = document.querySelector('.navbar .right-menu');
    if (!rightMenu) return;
    let switcher = document.getElementById(SWITCHER_ID);
    if (!switcher) switcher = createSwitcherElement();
    if (switcher.parentElement !== rightMenu) {
      rightMenu.insertBefore(switcher, rightMenu.firstChild);
    }
    renderSwitcherContent(switcher);
  }

  function applyAndRefreshUI() {
    injectStyleSheet();
    core.applyThemeToRoot(document.documentElement, currentSettings);
    if (privacyLib && typeof privacyLib.sync === 'function') {
      privacyLib.sync(currentSettings);
    }
    const switcher = document.getElementById(SWITCHER_ID);
    if (switcher) renderSwitcherContent(switcher);
    else ensureSwitcherMounted();
  }

  function persistSettings(patch) {
    const merged = Object.assign({}, currentSettings, patch);
    if (patch && patch.customColors) {
      merged.customColors = Object.assign({}, currentSettings.customColors, patch.customColors);
    }
    if (patch && patch.privacy) {
      merged.privacy = Object.assign({}, currentSettings.privacy, patch.privacy);
    }
    currentSettings = core.normalizeSettings(merged);
    writeStoredSettings(currentSettings);
    applyAndRefreshUI();
  }

  function registerManagerMenu() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try {
      const { map, order } = core.getActiveThemeRegistry(currentSettings);
      for (const id of order) {
        GM_registerMenuCommand('切换主题：' + map[id].name, () => {
          persistSettings({ enabled: true, theme: id });
        });
      }
      GM_registerMenuCommand('恢复全部预装皮肤', () => {
        persistSettings({ uninstalledBuiltinIds: [] });
      });
      GM_registerMenuCommand('开关：启用/暂停主题美化', () => {
        persistSettings({ enabled: !currentSettings.enabled });
      });
      GM_registerMenuCommand('开关：显示/隐藏顶栏切换按钮', () => {
        persistSettings({ showTopSwitcher: !currentSettings.showTopSwitcher });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏收益数据', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideIncome: !p.hideIncome } });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏组件信息', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideComponent: !p.hideComponent } });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏敏感资料', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideSensitive: !p.hideSensitive } });
      });
    } catch (_) {}
  }

  function bootstrapDom() {
    injectStyleSheet();
    applyAndRefreshUI();

    document.addEventListener('click', () => {
      if (pickerLib && pickerLib.isRecentlyDragging()) return;
      const switcher = document.getElementById(SWITCHER_ID);
      if (switcher) {
        closeUninstallConfirm(switcher);
        if (expandedDescId) {
          expandedDescId = null;
          renderSwitcherContent(switcher);
        }
        switcher.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const switcher = document.getElementById(SWITCHER_ID);
        if (switcher) {
          if (pendingUninstallId) closeUninstallConfirm(switcher);
          else switcher.classList.remove('is-open');
        }
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === core.PACKS_CACHE_KEY && event.newValue) {
        const env = parseEnvelope(event.newValue);
        if (env && env.updatedAt >= lastWriteTs) {
          if (env.updatedAt > lastWriteTs) lastWriteTs = env.updatedAt;
          core.setInstalledPacks(Array.isArray(env.data) ? env.data : []);
          currentSettings = core.normalizeSettings(currentSettings);
          applyAndRefreshUI();
        }
      } else if (event.key === core.LOCAL_CACHE_KEY && event.newValue) {
        const env = parseEnvelope(event.newValue);
        if (env && env.updatedAt >= lastWriteTs) {
          if (env.updatedAt > lastWriteTs) lastWriteTs = env.updatedAt;
          currentSettings = core.normalizeSettings(env.data && typeof env.data === 'object' ? env.data : null);
          applyAndRefreshUI();
        }
      }
    });

    const observer = new MutationObserver(() => {
      if (!document.getElementById(STYLE_ID)) injectStyleSheet();
      const rightMenu = document.querySelector('.navbar .right-menu');
      if (rightMenu && !document.getElementById(SWITCHER_ID)) {
        ensureSwitcherMounted();
      }
    });

    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  registerManagerMenu();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapDom, { once: true });
  } else {
    bootstrapDom();
  }
})();
