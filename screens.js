/* Lucky Lounge screens: layout and game rules for each screen. */
window.APP = window.APP || { screens: {} };
APP.screens = APP.screens || {};
APP.screens["Main"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px; letter-spacing: -0.5px; white-space: nowrap\">Lucky Lounge</h1>\n    <div style=\"display: flex; gap: 8px; align-items: center\">\n      <a href=\"Accessibility.dc.html\" aria-label=\"Accessibility options\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center; color: #FFF4DC\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"4.5\" r=\"1.8\"></circle><path d=\"M5 8.5l7 1.5 7-1.5M12 10v5l-3 6M12 15l3 6\"></path></svg>\n      </a>\n      <a href=\"DailyChips.dc.html\" aria-label=\"{{bank}} chips. Get more chips\" style=\"height: 44px; padding: 0 6px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n        <span>{{bank}}</span>\n        <span style=\"width: 32px; height: 32px; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; justify-content: center\">\n          <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"></path></svg>\n        </span>\n      </a>\n    </div>\n  </header>\n\n  <section style=\"margin: 12px 20px 0; padding: 18px; border-radius: 20px; background: radial-gradient(ellipse at 50% 0%, #B5303F 0%, #6E1420 55%, #3E0810 100%); color: #FFF4DC; border: 3px solid #E8A81C; outline: 3px dotted #FFE07A; outline-offset: -10px; box-shadow: 0 0 0 2px #1A0C02, 0 0 26px rgba(255,170,30,0.35); display: flex; flex-direction: column; gap: 10px\">\n    <span style=\"font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #FFD98A\">Daily chips</span>\n    <div class=\"gold-text\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">{{dailyTitle}}</div>\n    <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 12px\">\n      <span style=\"font-size: 14px; line-height: 1.35\">New chips every 5 hours.<br>No limit on how many you keep.</span>\n      <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; padding: 0 22px; height: 44px; border-radius: 22px; display: flex; align-items: center; font-weight: 700; font-size: 16px\">{{dailyCta}}</a>\n    </div>\n  </section>\n\n  <div style=\"display: flex; justify-content: space-between; align-items: baseline; padding: 24px 20px 12px\">\n    <h2 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 22px\">Games</h2>\n    <span style=\"font-size: 14px; color: #D2BC92\">Fake chips only \u00b7 no real money</span>\n  </div>\n\n  <div style=\"flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 12px; padding: 0 20px 16px\">\n    <a href=\"Blackjack.dc.html\" style=\"min-height: 0; box-sizing: border-box; border-radius: 20px; background: radial-gradient(ellipse at 30% 15%, #1F8F5E 0%, #07402A 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 16px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden\">\n      <div style=\"display: flex; padding: 6px 0 0 6px\">\n        <div style=\"width: 44px; height: 62px; border-radius: 7px; background: #FFFFFF; color: #141414; transform: rotate(-8deg); display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">A<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2C9 6 4 9 4 13.5a4 4 0 0 0 7 2.6L10 22h4l-1-5.9a4 4 0 0 0 7-2.6C20 9 15 6 12 2z\"></path></svg></div>\n        <div style=\"width: 44px; height: 62px; margin-left: -10px; margin-top: 6px; border-radius: 7px; background: #FFFFFF; color: #C8102E; transform: rotate(7deg); display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">K<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 21C7 17 2.5 13.4 2.5 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.5 2.6C21.5 13.4 17 17 12 21z\"></path></svg></div>\n      </div>\n      <div>\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px\">Blackjack</div>\n        <div style=\"font-size: 13px; color: rgba(255,255,255,0.85)\">Beat the dealer to 21</div>\n      </div>\n    </a>\n    <a href=\"Poker.dc.html\" style=\"min-height: 0; box-sizing: border-box; border-radius: 20px; background: radial-gradient(ellipse at 30% 15%, #B5303F 0%, #4A0A14 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 16px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden\">\n      <div style=\"display: flex; padding-top: 8px\">\n        <div class=\"chip chip-1k\" style=\"width: 46px; height: 46px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45)\"></div>\n        <div class=\"chip chip-10\" style=\"width: 46px; height: 46px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); margin-left: -14px; margin-top: 14px\"></div>\n        <div class=\"chip chip-500\" style=\"width: 46px; height: 46px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); margin-left: -14px\"></div>\n      </div>\n      <div>\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px\">Poker</div>\n        <div style=\"font-size: 13px; color: rgba(255,255,255,0.85)\">Texas Hold'em vs bots</div>\n      </div>\n    </a>\n    <a href=\"Roulette.dc.html\" style=\"min-height: 0; box-sizing: border-box; border-radius: 20px; background: radial-gradient(ellipse at 30% 15%, #3A2A8C 0%, #120A2E 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 16px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden\">\n      <div style=\"width: 72px; height: 72px; box-sizing: border-box; border-radius: 50%; background: repeating-conic-gradient(#D7263D 0deg 9.73deg, #141414 9.73deg 19.46deg); border: 5px solid #C79A3A; display: flex; align-items: center; justify-content: center\">\n        <div style=\"width: 24px; height: 24px; border-radius: 50%; background: #C79A3A; border: 3px solid #3B2A8C\"></div>\n      </div>\n      <div>\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px\">Roulette</div>\n        <div style=\"font-size: 13px; color: rgba(255,255,255,0.85)\">Red, black or a number</div>\n      </div>\n    </a>\n    <a href=\"Slots.dc.html\" style=\"min-height: 0; box-sizing: border-box; border-radius: 20px; background: radial-gradient(ellipse at 30% 15%, #9A2230 0%, #3E0810 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 16px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden\">\n      <div style=\"display: flex; gap: 5px; padding: 8px; border-radius: 12px; background: #0B0602; border: 2px solid #E8A81C; align-self: flex-start\">\n        <div style=\"width: 30px; height: 44px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">7</div>\n        <div style=\"width: 30px; height: 44px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">7</div>\n        <div style=\"width: 30px; height: 44px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">7</div>\n      </div>\n      <div>\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px\">Slots</div>\n        <div style=\"font-size: 13px; color: rgba(255,255,255,0.85)\">6 machines to try</div>\n      </div>\n    </a>\n    <a href=\"ThreeCardPoker.dc.html\" style=\"grid-column: span 2; height: 76px; box-sizing: border-box; border-radius: 20px; background: radial-gradient(ellipse at 30% 15%, #2A5DB0 0%, #0A1D40 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 10px 16px; display: flex; align-items: center; gap: 14px; overflow: hidden\">\n      <div style=\"display: flex; flex-shrink: 0; padding-left: 2px\">\n        <div style=\"width: 30px; height: 42px; border-radius: 5px; background: #FFFFFF; color: #141414; transform: rotate(-10deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px\">8</div>\n        <div style=\"width: 30px; height: 42px; margin-left: -8px; margin-top: -4px; border-radius: 5px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px\">8</div>\n        <div style=\"width: 30px; height: 42px; margin-left: -8px; border-radius: 5px; background: #FFFFFF; color: #C8102E; transform: rotate(10deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px\">K</div>\n      </div>\n      <div style=\"flex: 1; min-width: 0\">\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 18px\">Three Card Poker</div>\n        <div style=\"font-size: 13px; color: rgba(255,255,255,0.85)\">3 cards vs the dealer</div>\n      </div>\n      <span style=\"flex-shrink: 0; height: 26px; padding: 0 10px; border-radius: 13px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; font-size: 12px; font-weight: 800\">New</span>\n    </a>\n  </div>\n\n  <nav aria-label=\"Main\" style=\"flex-shrink: 0; display: flex; justify-content: space-around; padding: 8px 8px 22px; background: #1C1108; border-top: 1px solid #4A3214\">\n    <a href=\"Main.dc.html\" aria-current=\"page\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #FFC93C; font-size: 12px; font-weight: 700\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg>Lobby</a>\n    <a href=\"Shop.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg>Shop</a>\n    <a href=\"DailyChips.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"></rect><path d=\"M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z\"></path></svg>Daily</a>\n    <a href=\"Settings.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12\"></path><circle cx=\"16\" cy=\"6\" r=\"2\"></circle><circle cx=\"10\" cy=\"12\" r=\"2\"></circle><circle cx=\"18\" cy=\"18\" r=\"2\"></circle></svg>Settings</a>\n  </nav>\n</div>", make: function () {
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}

return Component;
} };

APP.screens["Desktop"] = { template: "<div style=\"min-height: 100vh; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 55%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-wrap: wrap\">\n  <aside style=\"flex: 1 1 220px; max-width: 100%; box-sizing: border-box; padding: 28px 18px; background: #1C1108; border-right: 1px solid #4A3214; display: flex; flex-direction: column; gap: 22px\">\n    <div class=\"gold-text\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 26px; letter-spacing: -0.5px; padding: 0 10px\">Lucky Lounge</div>\n    <nav aria-label=\"Main\" style=\"display: flex; flex-direction: column; gap: 4px\">\n      <a href=\"Desktop.dc.html\" aria-current=\"page\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 15px\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg>Lobby</a>\n      <a href=\"Blackjack.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\"><span style=\"width: 20px; height: 20px; border-radius: 6px; background: #0F6B47\"></span>Blackjack</a>\n      <a href=\"Poker.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\"><span style=\"width: 20px; height: 20px; border-radius: 6px; background: #8E1F2F\"></span>Poker</a>\n      <a href=\"ThreeCardPoker.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\"><span style=\"width: 20px; height: 20px; border-radius: 6px; background: #16346B; border: 1px solid #8A6A2A; box-sizing: border-box\"></span>Three Card Poker</a>\n      <a href=\"Roulette.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\"><span style=\"width: 20px; height: 20px; border-radius: 6px; background: #3B2A8C\"></span>Roulette</a>\n      <a href=\"Slots.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\"><span style=\"width: 20px; height: 20px; border-radius: 6px; background: #0F5F7A\"></span>Slots</a>\n      <div style=\"height: 1px; background: #4A3214; margin: 10px 0\"></div>\n      <a href=\"Shop.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg>Shop</a>\n      <a href=\"DailyChips.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"></rect><path d=\"M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z\"></path></svg>Daily chips</a>\n      <a href=\"Settings.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12\"></path><circle cx=\"16\" cy=\"6\" r=\"2\"></circle><circle cx=\"10\" cy=\"12\" r=\"2\"></circle><circle cx=\"18\" cy=\"18\" r=\"2\"></circle></svg>Settings</a>\n      <a href=\"Accessibility.dc.html\" style=\"min-height: 44px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; color: #E8D6B0\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"4.5\" r=\"1.8\"></circle><path d=\"M5 8.5l7 1.5 7-1.5M12 10v5l-3 6M12 15l3 6\"></path></svg>Accessibility</a>\n    </nav>\n  </aside>\n\n  <main style=\"flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 28px 40px 40px; display: flex; flex-direction: column; gap: 28px\">\n    <div style=\"display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between\">\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 36px\">Lobby</h1>\n      <div style=\"height: 48px; padding: 0 18px 0 10px; border-radius: 24px; background: #2E1C0C; display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 18px\">\n        <svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n        {{bank}} chips\n      </div>\n    </div>\n\n    <section style=\"border-radius: 24px; background: radial-gradient(ellipse at 50% 0%, #B5303F 0%, #6E1420 55%, #3E0810 100%); color: #FFF4DC; border: 3px solid #E8A81C; outline: 3px dotted #FFE07A; outline-offset: -10px; box-shadow: 0 0 0 2px #1A0C02, 0 0 26px rgba(255,170,30,0.35); padding: 24px 28px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between\">\n      <div style=\"display: flex; flex-direction: column; gap: 6px; min-width: 0\">\n        <span style=\"font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #FFD98A\">Daily chips</span>\n        <span class=\"gold-text\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 32px; line-height: 1.1\">{{dailyTitle}}</span>\n        <span style=\"font-size: 15px\">New chips every 5 hours. No limit on how many you keep.</span>\n      </div>\n      <a href=\"DailyChips.dc.html\" style=\"height: 52px; padding: 0 30px; border-radius: 26px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; font-weight: 800; font-size: 17px\">{{dailyCta}}</a>\n    </section>\n\n    <section style=\"display: flex; flex-direction: column; gap: 14px\">\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; justify-content: space-between\">\n        <h2 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 24px\">Games</h2>\n        <span style=\"font-size: 14px; color: #D2BC92\">Fake chips only \u00b7 no real money</span>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 16px\">\n        <a href=\"Blackjack.dc.html\" style=\"min-height: 200px; box-sizing: border-box; border-radius: 22px; background: radial-gradient(ellipse at 30% 15%, #1F8F5E 0%, #07402A 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 20px; display: flex; flex-direction: column; justify-content: space-between\">\n          <div style=\"display: flex; padding-left: 4px\">\n            <div style=\"width: 52px; height: 72px; border-radius: 8px; background: #FFFFFF; color: #141414; transform: rotate(-8deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 22px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">A</div>\n            <div style=\"width: 52px; height: 72px; margin-left: -12px; margin-top: 6px; border-radius: 8px; background: #FFFFFF; color: #C8102E; transform: rotate(7deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 22px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">K</div>\n          </div>\n          <div><div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Blackjack</div><div style=\"font-size: 14px; color: rgba(255,255,255,0.85)\">Beat the dealer to 21</div></div>\n        </a>\n        <a href=\"Poker.dc.html\" style=\"min-height: 200px; box-sizing: border-box; border-radius: 22px; background: radial-gradient(ellipse at 30% 15%, #B5303F 0%, #4A0A14 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 20px; display: flex; flex-direction: column; justify-content: space-between\">\n          <div style=\"display: flex; padding-top: 6px\">\n            <div class=\"chip chip-1k\" style=\"width: 52px; height: 52px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45)\"></div>\n            <div class=\"chip chip-10\" style=\"width: 52px; height: 52px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); margin-left: -16px; margin-top: 14px\"></div>\n            <div class=\"chip chip-500\" style=\"width: 52px; height: 52px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); margin-left: -16px\"></div>\n          </div>\n          <div><div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Poker</div><div style=\"font-size: 14px; color: rgba(255,255,255,0.85)\">Texas Hold'em vs bots</div></div>\n        </a>\n        <a href=\"Roulette.dc.html\" style=\"min-height: 200px; box-sizing: border-box; border-radius: 22px; background: radial-gradient(ellipse at 30% 15%, #3A2A8C 0%, #120A2E 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 20px; display: flex; flex-direction: column; justify-content: space-between\">\n          <div style=\"width: 80px; height: 80px; box-sizing: border-box; border-radius: 50%; background: repeating-conic-gradient(#D7263D 0deg 9.73deg, #141414 9.73deg 19.46deg); border: 6px solid #C79A3A; display: flex; align-items: center; justify-content: center\"><div style=\"width: 26px; height: 26px; border-radius: 50%; background: #C79A3A; border: 3px solid #3B2A8C\"></div></div>\n          <div><div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Roulette</div><div style=\"font-size: 14px; color: rgba(255,255,255,0.85)\">Red, black or a number</div></div>\n        </a>\n        <a href=\"Slots.dc.html\" style=\"min-height: 200px; box-sizing: border-box; border-radius: 22px; background: radial-gradient(ellipse at 30% 15%, #9A2230 0%, #3E0810 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 20px; display: flex; flex-direction: column; justify-content: space-between\">\n          <div style=\"display: flex; gap: 6px; padding: 8px; border-radius: 12px; background: #0B0602; border: 2px solid #E8A81C; align-self: flex-start\">\n            <div style=\"width: 34px; height: 50px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px\">7</div>\n            <div style=\"width: 34px; height: 50px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px\">7</div>\n            <div style=\"width: 34px; height: 50px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px\">7</div>\n          </div>\n          <div><div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Slots</div><div style=\"font-size: 14px; color: rgba(255,255,255,0.85)\">6 machines to try</div></div>\n        </a>\n        <a href=\"ThreeCardPoker.dc.html\" style=\"min-height: 200px; box-sizing: border-box; border-radius: 22px; background: radial-gradient(ellipse at 30% 15%, #2A5DB0 0%, #0A1D40 80%); border: 2px solid rgba(232,168,28,0.75); box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 14px rgba(0,0,0,0.5); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; position: relative\">\n          <span style=\"position: absolute; top: 16px; right: 16px; height: 26px; padding: 0 10px; border-radius: 13px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; font-size: 12px; font-weight: 800\">New</span>\n          <div style=\"display: flex; padding: 6px 0 0 4px\">\n            <div style=\"width: 36px; height: 50px; border-radius: 6px; background: #FFFFFF; color: #141414; transform: rotate(-10deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">8</div>\n            <div style=\"width: 36px; height: 50px; margin-left: -10px; margin-top: -4px; border-radius: 6px; background: #FFFFFF; color: #C8102E; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">8</div>\n            <div style=\"width: 36px; height: 50px; margin-left: -10px; border-radius: 6px; background: #FFFFFF; color: #C8102E; transform: rotate(10deg); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3)\">K</div>\n          </div>\n          <div><div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Three Card Poker</div><div style=\"font-size: 14px; color: rgba(255,255,255,0.85)\">3 cards vs the dealer</div></div>\n        </a>\n      </div>\n    </section>\n\n    <section style=\"display: flex; flex-direction: column; gap: 14px\">\n      <h2 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 24px\">Slot machines</h2>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px\">\n        <sc-for list=\"{{machines}}\" as=\"m\" hint-placeholder-count=\"6\">\n          <a href=\"Slots.dc.html\" style=\"min-height: 96px; box-sizing: border-box; padding: 14px; border-radius: 16px; background: {{m.body}}; border: 3px solid {{m.trim}}; display: flex; flex-direction: column; justify-content: space-between; gap: 8px\">\n            <span style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 17px\">{{m.name}}</span>\n            <span style=\"font-size: 13px; color: rgba(255,255,255,0.88)\">{{m.note}}</span>\n          </a>\n        </sc-for>\n      </div>\n    </section>\n\n    <section aria-label=\"Keyboard controls\" style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; padding: 18px 22px; display: flex; flex-wrap: wrap; gap: 12px 28px; align-items: center\">\n      <span style=\"font-weight: 700; font-size: 15px\">Play with your keyboard</span>\n      <span style=\"font-size: 14px; color: #E8D6B0; display: flex; align-items: center; gap: 8px\"><kbd style=\"min-width: 28px; height: 28px; padding: 0 6px; box-sizing: border-box; border-radius: 6px; background: #33210F; border: 1px solid #8A6A2A; display: inline-flex; align-items: center; justify-content: center; font: 700 13px Inter, sans-serif; color: #FFF4DC\">H</kbd>Hit</span>\n      <span style=\"font-size: 14px; color: #E8D6B0; display: flex; align-items: center; gap: 8px\"><kbd style=\"min-width: 28px; height: 28px; padding: 0 6px; box-sizing: border-box; border-radius: 6px; background: #33210F; border: 1px solid #8A6A2A; display: inline-flex; align-items: center; justify-content: center; font: 700 13px Inter, sans-serif; color: #FFF4DC\">S</kbd>Stand</span>\n      <span style=\"font-size: 14px; color: #E8D6B0; display: flex; align-items: center; gap: 8px\"><kbd style=\"min-width: 28px; height: 28px; padding: 0 6px; box-sizing: border-box; border-radius: 6px; background: #33210F; border: 1px solid #8A6A2A; display: inline-flex; align-items: center; justify-content: center; font: 700 13px Inter, sans-serif; color: #FFF4DC\">Space</kbd>Spin or deal</span>\n      <span style=\"font-size: 14px; color: #E8D6B0; display: flex; align-items: center; gap: 8px\"><kbd style=\"min-width: 28px; height: 28px; padding: 0 6px; box-sizing: border-box; border-radius: 6px; background: #33210F; border: 1px solid #8A6A2A; display: inline-flex; align-items: center; justify-content: center; font: 700 13px Inter, sans-serif; color: #FFF4DC\">Tab</kbd>Move between buttons</span>\n    </section>\n  </main>\n</div>", make: function () {
class Component extends DCLogic {
  renderVals() {
    return {
      machines: [
        { name: 'Golden Bells', body: '#6E1420', trim: '#E8A81C', note: 'Bells collect cherries' },
        { name: 'Neon 7s', body: '#1C1226', trim: '#FF3EA5', note: 'Stars collect cherries' },
        { name: 'Gem Rush', body: '#123068', trim: '#39C8F3', note: 'Stars collect hearts' },
        { name: 'Pirate Gold', body: '#4A2E0A', trim: '#E8A81C', note: 'Bells collect coins' },
        { name: 'Space Spins', body: '#2E1F78', trim: '#B9A7FF', note: 'Stars collect gems' },
        { name: 'Lucky Clover', body: '#0D5A3A', trim: '#E8A81C', note: 'Clovers collect coins' }
      ]
    };
  }
}

return Component;
} };

APP.screens["DailyChips"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Daily chips</h1>\n    </div>\n    <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n      <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n      <span>{{balance}}</span>\n    </div>\n  </header>\n\n  <section style=\"margin: 12px 20px 0; padding: 20px; border-radius: 20px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center\">\n    <span style=\"font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px\">Free chips</span>\n    <div style=\"display: flex; align-items: center; gap: 10px\">\n      <svg width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#1A1405\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#FFC93C\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#FFC93C\"></circle></svg>\n      <span style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 52px; line-height: 1\">{{dailyAmount}}</span>\n    </div>\n    <sc-if value=\"{{notClaimed}}\" hint-placeholder-val=\"{{ true }}\">\n      <button type=\"button\" onClick=\"{{claim}}\" style=\"margin-top: 10px; width: 100%; height: 52px; border: 0; border-radius: 26px; background: #1A1405; color: #FFC93C; font: 700 17px Inter, system-ui, sans-serif; cursor: pointer\">Claim chips</button>\n    </sc-if>\n    <sc-if value=\"{{claimed}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"margin-top: 10px; width: 100%; height: 52px; box-sizing: border-box; border-radius: 26px; border: 2px solid #1A1405; display: flex; align-items: center; justify-content: center; gap: 6px; font-weight: 700; font-size: 14px\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"></path></svg>\n        {{nextIn}}\n      </div>\n    </sc-if>\n  </section>\n\n  <section style=\"margin: 16px 20px 0; padding: 18px; border-radius: 20px; background: #24160B; border: 1px solid #5A3C16; display: flex; gap: 16px; align-items: center\">\n    <div style=\"position: relative; width: 96px; height: 96px; flex-shrink: 0\">\n      <svg width=\"96\" height=\"96\" viewBox=\"0 0 96 96\" aria-hidden=\"true\"><circle cx=\"48\" cy=\"48\" r=\"42\" fill=\"none\" stroke=\"#4A3214\" stroke-width=\"8\"></circle><circle cx=\"48\" cy=\"48\" r=\"42\" fill=\"none\" stroke=\"#FFC93C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-dasharray=\"{{ringDash}}\" transform=\"rotate(-90 48 48)\"></circle></svg>\n      <div style=\"position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n        <span style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 20px\">{{restockLabel}}</span>\n        <span style=\"font-size: 11px; color: #D2BC92\">next chips</span>\n      </div>\n    </div>\n    <div style=\"display: flex; flex-direction: column; gap: 6px\">\n      <h2 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 19px\">Out of chips?</h2>\n      <p style=\"margin: 0; font-size: 14px; line-height: 1.4; color: #E8D6B0\">The tables lock until your chips restock. A timer shows exactly how long is left.</p>\n      <a href=\"Settings.dc.html\" style=\"font-size: 14px; font-weight: 700; color: #FFC93C; padding: 4px 0\">Remind me when ready</a>\n    </div>\n  </section>\n\n  <h2 style=\"margin: 24px 20px 8px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 19px\">How chips work</h2>\n  <ul style=\"list-style: none; margin: 0; padding: 0 20px; display: flex; flex-direction: column; gap: 4px\">\n    <li style=\"display: flex; align-items: center; gap: 12px; min-height: 44px\">\n      <span style=\"width: 36px; height: 36px; border-radius: 10px; background: #2E1C0C; display: flex; align-items: center; justify-content: center; color: #FFC93C; flex-shrink: 0\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7v5l3 2\"></path></svg></span>\n      <span style=\"font-size: 15px; line-height: 1.35\">A fresh batch of 3,500 chips every 5 hours</span>\n    </li>\n    <li style=\"display: flex; align-items: center; gap: 12px; min-height: 44px\">\n      <span style=\"width: 36px; height: 36px; border-radius: 10px; background: #2E1C0C; display: flex; align-items: center; justify-content: center; color: #FFC93C; flex-shrink: 0\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 17l6-6 4 4 6-7\"></path><path d=\"M15 8h5v5\"></path></svg></span>\n      <span style=\"font-size: 15px; line-height: 1.35\">No cap: keep every chip you win</span>\n    </li>\n    <li style=\"display: flex; align-items: center; gap: 12px; min-height: 44px\">\n      <span style=\"width: 36px; height: 36px; border-radius: 10px; background: #2E1C0C; display: flex; align-items: center; justify-content: center; color: #FFC93C; flex-shrink: 0\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg></span>\n      <span style=\"font-size: 15px; line-height: 1.35\">Spend chips on themes and chip designs</span>\n    </li>\n  </ul>\n\n  <nav aria-label=\"Main\" style=\"margin-top: auto; flex-shrink: 0; display: flex; justify-content: space-around; padding: 8px 8px 22px; background: #1C1108; border-top: 1px solid #4A3214\">\n    <a href=\"Main.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg>Lobby</a>\n    <a href=\"Shop.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg>Shop</a>\n    <a href=\"DailyChips.dc.html\" aria-current=\"page\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #FFC93C; font-size: 12px; font-weight: 700\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"></rect><path d=\"M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z\"></path></svg>Daily</a>\n    <a href=\"Settings.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12\"></path><circle cx=\"16\" cy=\"6\" r=\"2\"></circle><circle cx=\"10\" cy=\"12\" r=\"2\"></circle><circle cx=\"18\" cy=\"18\" r=\"2\"></circle></svg>Settings</a>\n  </nav>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tick: 0 };
  }
  renderVals() {
    const Bank = APP.Bank;
    const left = Bank.msLeft();
    const ready = Bank.ready();
    const pad = (n) => String(n).padStart(2, '0');
    const h = Math.floor(left / 3600000), m = Math.floor(left % 3600000 / 60000), sec = Math.floor(left % 60000 / 1000);
    const done = ready ? 1 : 1 - left / Bank.period;
    return {
      balance: Bank.balance.toLocaleString('en-GB'),
      notClaimed: ready,
      claimed: !ready,
      nextIn: 'Claimed · next chips in ' + pad(h) + ':' + pad(m) + ':' + pad(sec),
      restockLabel: ready ? 'Ready' : h + 'h ' + pad(m) + 'm',
      dailyAmount: Bank.daily.toLocaleString('en-GB'),
      ringDash: Math.max(1, Math.round(264 * done)) + ' 264',
      claim: () => { if (Bank.claim()) this.setState({ tick: Date.now() }); }
    };
  }
}

return Component;
} };

APP.screens["Shop"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Shop</h1>\n    </div>\n    <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n      <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n      <span>{{balance}}</span>\n    </div>\n  </header>\n\n  <div role=\"tablist\" aria-label=\"Shop sections\" style=\"margin: 8px 20px 0; padding: 4px; border-radius: 26px; background: #24160B; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px\">\n    <button type=\"button\" role=\"tab\" aria-selected=\"{{themesOn}}\" onClick=\"{{showThemes}}\" style=\"height: 44px; border: 0; border-radius: 22px; background: {{themesBg}}; color: {{themesFg}}; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Table themes</button>\n    <button type=\"button\" role=\"tab\" aria-selected=\"{{chipsOn}}\" onClick=\"{{showChips}}\" style=\"height: 44px; border: 0; border-radius: 22px; background: {{chipsBg}}; color: {{chipsFg}}; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Chip designs</button>\n  </div>\n  <p style=\"margin: 10px 20px 0; font-size: 13px; line-height: 1.4; color: #D2BC92\">{{tabNote}}</p>\n  <div role=\"status\" style=\"margin: 8px 20px 10px; min-height: 36px; padding: 8px 12px; box-sizing: border-box; border-radius: 12px; background: {{flashBg}}; color: {{flashFg}}; font-size: 13px; font-weight: 700; line-height: 1.35; display: flex; align-items: center\">{{flashText}}</div>\n\n  <sc-if value=\"{{themesOn}}\" hint-placeholder-val=\"{{ true }}\">\n    <div style=\"flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); gap: 10px; padding: 0 20px 14px\">\n      <sc-for list=\"{{themes}}\" as=\"t\" hint-placeholder-count=\"6\">\n        <div style=\"min-height: 0; padding: 9px; border-radius: 18px; background: #24160B; border: {{t.border}}; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px\">\n          <div aria-hidden=\"true\" class=\"table-rail {{t.shine}}\" style=\"{{t.vars}} --rail-w: 7px; position: relative; flex: 1; min-height: 50px; box-sizing: border-box; border-radius: 40px; border: 7px solid transparent; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi) 0%, var(--felt) 45%, var(--felt-lo) 100%) padding-box, linear-gradient(175deg, var(--rail-1) 0%, var(--rail-2) 18%, var(--rail-3) 50%, var(--rail-4) 82%, var(--rail-5) 100%) border-box; box-shadow: inset 0 0 0 1.5px var(--trim), 0 0 0 1px #0A0400, 0 0 12px var(--rail-glow); display: flex; align-items: center; justify-content: center; gap: 4px\">\n            <div style=\"width: 16px; height: 23px; border-radius: 3px; background: #FFFFFF; box-shadow: 0 2px 4px rgba(0,0,0,0.4)\"></div>\n            <div style=\"width: 16px; height: 23px; border-radius: 3px; background: #FFFFFF; box-shadow: 0 2px 4px rgba(0,0,0,0.4)\"></div>\n            <div class=\"chip chip-100\" style=\"width: 18px; height: 18px; margin-left: 4px; box-sizing: border-box; border-radius: 50%; border: 1px solid rgba(0,0,0,0.45)\"></div>\n          </div>\n          <div style=\"display: flex; flex-direction: column; gap: 1px\">\n            <span style=\"display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 15px\">{{t.name}}<sc-if value=\"{{t.premium}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"gold-text\" style=\"font-size: 10px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; padding: 1px 0\">Premium</span></sc-if></span>\n            <span style=\"font-size: 12px; line-height: 1.3; color: #D2BC92\">{{t.blurb}}</span>\n          </div>\n          <sc-if value=\"{{t.isEquipped}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"height: 38px; border-radius: 19px; border: 2px solid #FFC93C; box-sizing: border-box; color: #FFC93C; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px\">In use</div>\n          </sc-if>\n          <sc-if value=\"{{t.isOwned}}\" hint-placeholder-val=\"{{ false }}\">\n            <button type=\"button\" onClick=\"{{t.use}}\" style=\"height: 38px; border-radius: 19px; border: 2px solid #8A6A2A; background: transparent; color: #FFF4DC; font: 700 14px Inter, system-ui, sans-serif; cursor: pointer\">Use</button>\n          </sc-if>\n          <sc-if value=\"{{t.canBuy}}\" hint-placeholder-val=\"{{ true }}\">\n            <button type=\"button\" onClick=\"{{t.buy}}\" style=\"height: 38px; border-radius: 19px; border: 0; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 700 14px Inter, system-ui, sans-serif; cursor: pointer\">Buy \u00b7 {{t.price}}</button>\n          </sc-if>\n          <sc-if value=\"{{t.cantAfford}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"height: 38px; border-radius: 19px; background: #33210F; color: #D2BC92; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px\">{{t.price}} \u00b7 need more</div>\n          </sc-if>\n        </div>\n      </sc-for>\n    </div>\n  </sc-if>\n\n  <sc-if value=\"{{chipsOn}}\" hint-placeholder-val=\"{{ false }}\">\n    <div style=\"flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); gap: 10px; padding: 0 20px 14px\">\n      <sc-for list=\"{{chips}}\" as=\"c\" hint-placeholder-count=\"6\">\n        <div style=\"min-height: 0; padding: 9px; border-radius: 18px; background: #24160B; border: {{c.border}}; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px\">\n          <div aria-hidden=\"true\" class=\"{{c.shine}}\" style=\"{{c.vars}} flex: 1; min-height: 50px; border-radius: 12px; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi, #1F8F5E) 0%, var(--felt, #0F6B47) 45%, var(--felt-lo, #07402A) 100%); display: flex; align-items: center; justify-content: center\">\n            <div style=\"position: relative; width: 146px; height: 44px\">\n              <sc-for list=\"{{c.sample}}\" as=\"k\" hint-placeholder-count=\"4\">\n                <span class=\"chip {{k.cls}}\" style=\"position: absolute; top: 0; left: {{k.left}}; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.45); box-shadow: 0 3px 0 rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; font: 800 11px Inter, system-ui, sans-serif; text-shadow: 0 1px 1px rgba(0,0,0,0.3)\">{{k.label}}</span>\n              </sc-for>\n            </div>\n          </div>\n          <div style=\"display: flex; flex-direction: column; gap: 1px\">\n            <span style=\"display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 15px\">{{c.name}}<sc-if value=\"{{c.premium}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"gold-text\" style=\"font-size: 10px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; padding: 1px 0\">Premium</span></sc-if></span>\n            <span style=\"font-size: 12px; line-height: 1.3; color: #D2BC92\">{{c.blurb}}</span>\n          </div>\n          <sc-if value=\"{{c.isEquipped}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"height: 38px; border-radius: 19px; border: 2px solid #FFC93C; box-sizing: border-box; color: #FFC93C; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px\">In use</div>\n          </sc-if>\n          <sc-if value=\"{{c.isOwned}}\" hint-placeholder-val=\"{{ false }}\">\n            <button type=\"button\" onClick=\"{{c.use}}\" style=\"height: 38px; border-radius: 19px; border: 2px solid #8A6A2A; background: transparent; color: #FFF4DC; font: 700 14px Inter, system-ui, sans-serif; cursor: pointer\">Use</button>\n          </sc-if>\n          <sc-if value=\"{{c.canBuy}}\" hint-placeholder-val=\"{{ true }}\">\n            <button type=\"button\" onClick=\"{{c.buy}}\" style=\"height: 38px; border-radius: 19px; border: 0; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 700 14px Inter, system-ui, sans-serif; cursor: pointer\">Buy \u00b7 {{c.price}}</button>\n          </sc-if>\n          <sc-if value=\"{{c.cantAfford}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"height: 38px; border-radius: 19px; background: #33210F; color: #D2BC92; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px\">{{c.price}} \u00b7 need more</div>\n          </sc-if>\n        </div>\n      </sc-for>\n    </div>\n  </sc-if>\n\n  <nav aria-label=\"Main\" style=\"flex-shrink: 0; display: flex; justify-content: space-around; padding: 8px 8px 22px; background: #1C1108; border-top: 1px solid #4A3214\">\n    <a href=\"Main.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg>Lobby</a>\n    <a href=\"Shop.dc.html\" aria-current=\"page\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #FFC93C; font-size: 12px; font-weight: 700\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg>Shop</a>\n    <a href=\"DailyChips.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"></rect><path d=\"M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z\"></path></svg>Daily</a>\n    <a href=\"Settings.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12\"></path><circle cx=\"16\" cy=\"6\" r=\"2\"></circle><circle cx=\"10\" cy=\"12\" r=\"2\"></circle><circle cx=\"18\" cy=\"18\" r=\"2\"></circle></svg>Settings</a>\n  </nav>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      tab: 'themes',
      balance: 12450,
      ownedThemes: ['classic'],
      themeOn: 'classic',
      ownedChips: ['classic'],
      chipOn: 'classic',
      flash: ''
    };
  }
  // table themes: felt colours (light, middle, dark), rail colours (5 stops), the thin trim line and an optional glow
  themeList() {
    return [
      { id: 'classic', name: 'Lounge Classic', price: 0, original: true, blurb: 'The original tables',
        felt: ['#1F8F5E', '#0F6B47', '#07402A'], rail: ['#7A4020', '#3A1A0C', '#1E0C05', '#3A1A0C', '#5A2E14'], trim: 'rgba(232,168,28,0.85)', glow: 'transparent' },
      { id: 'midnight', name: 'Midnight Blue', price: 2500, blurb: 'Navy felt, steel rails',
        felt: ['#2D5AA8', '#16346B', '#0A1B3D'], rail: ['#8A93A8', '#3A4058', '#1A1D2A', '#3A4058', '#646C82'], trim: 'rgba(205,215,235,0.85)', glow: 'transparent' },
      { id: 'royal', name: 'Royal Purple', price: 5000, blurb: 'Purple felt, gold rails',
        felt: ['#7047C2', '#4A2A8C', '#24104D'], rail: ['#FFE9A3', '#C79A3A', '#6E4A0C', '#C79A3A', '#F2D27A'], trim: 'rgba(255,240,190,0.9)', glow: 'transparent' },
      { id: 'ruby', name: 'Ruby Red', price: 7500, blurb: 'Red felt on every table',
        felt: ['#C23445', '#8E1F2F', '#45080F'], rail: ['#5A3426', '#2E1A12', '#140A06', '#2E1A12', '#4A2A1E'], trim: 'rgba(232,168,28,0.85)', glow: 'transparent' },
      { id: 'neon', name: 'Neon Vegas', price: 12000, blurb: 'Teal felt, glowing pink rails',
        felt: ['#147086', '#0B4252', '#041B23'], rail: ['#FF9AD5', '#FF3EA5', '#A10C5E', '#FF3EA5', '#FF9AD5'], trim: 'rgba(57,243,255,0.95)', glow: 'rgba(255,62,165,0.6)' },
      { id: 'gold', name: 'Gold Rush', price: 150000, shiny: true, blurb: 'Charcoal felt, shiny gold rails',
        felt: ['#4E463A', '#2E2921', '#12100C'], rail: ['#FFF6CC', '#F2B52E', '#8A5A00', '#FFE38A', '#C88A10'], trim: 'rgba(255,250,225,0.95)', glow: 'rgba(255,201,60,0.45)' }
    ];
  }
  // chip designs: for each chip value, the face colour, the edge-stripe colour and the number colour
  chipList() {
    return [
      { id: 'classic', name: 'Classic Casino', price: 0, blurb: 'Standard casino colours', inlay: '#F4EBD0',
        denoms: { 10: ['#2F6FDB', '#FFFFFF', '#FFFFFF'], 50: ['#1F9E6E', '#FFFFFF', '#FFFFFF'], 100: ['#D7263D', '#FFFFFF', '#FFFFFF'], 500: ['#141414', '#FFFFFF', '#FFFFFF'], '1k': ['#FFC93C', '#8A5A00', '#2A1600'], '5k': ['#7A1FD1', '#FFD54A', '#FFFFFF'] } },
      { id: 'ocean', name: 'Ocean', price: 1500, blurb: 'Sky to deep-sea blues', inlay: '#E6F6FF',
        denoms: { 10: ['#7FD3FF', '#FFFFFF', '#06324A'], 50: ['#22B8C9', '#E9FDFF', '#FFFFFF'], 100: ['#2F6FDB', '#CFE8FF', '#FFFFFF'], 500: ['#173F8A', '#8FD3FF', '#FFFFFF'], '1k': ['#0B2457', '#39F3FF', '#FFFFFF'], '5k': ['#00A39A', '#FFFFFF', '#FFFFFF'] } },
      { id: 'mint', name: 'Mint', price: 3000, blurb: 'Fresh greens', inlay: '#F0FFF6',
        denoms: { 10: ['#A6E8BF', '#FFFFFF', '#0B3B24'], 50: ['#4CCB8B', '#FFFFFF', '#FFFFFF'], 100: ['#1F9E6E', '#E6FFF3', '#FFFFFF'], 500: ['#0E6B48', '#B8F5D6', '#FFFFFF'], '1k': ['#08402C', '#7CFFC0', '#FFFFFF'], '5k': ['#E8FFF2', '#1F9E6E', '#0B3B24'] } },
      { id: 'onyx', name: 'Onyx', price: 6000, blurb: 'Black chips, coloured edges', inlay: '#C9A868',
        denoms: { 10: ['#161616', '#6FA8FF', '#FFFFFF'], 50: ['#161616', '#46D39A', '#FFFFFF'], 100: ['#161616', '#FF5A6E', '#FFFFFF'], 500: ['#161616', '#FFFFFF', '#FFFFFF'], '1k': ['#161616', '#FFC93C', '#FFC93C'], '5k': ['#161616', '#C38BFF', '#FFFFFF'] } },
      { id: 'neon', name: 'Neon', price: 10000, blurb: 'Dark purple with neon edges', inlay: '#1A0633',
        denoms: { 10: ['#2A0B4F', '#39F3FF', '#FFFFFF'], 50: ['#2A0B4F', '#3DFF8A', '#FFFFFF'], 100: ['#2A0B4F', '#FF3EA5', '#FFFFFF'], 500: ['#2A0B4F', '#FFE84A', '#FFFFFF'], '1k': ['#2A0B4F', '#B26BFF', '#FFFFFF'], '5k': ['#FF3EA5', '#39F3FF', '#FFFFFF'] } },
      { id: 'gold', name: 'Solid Gold', price: 100000, shiny: true, blurb: 'Shiny metal gold chips', inlay: '#FFE9A8',
        sheen: 'radial-gradient(circle at 30% 24%, rgba(255,255,240,0.42) 0, rgba(255,255,240,0) 38%), conic-gradient(from 25deg, rgba(255,250,220,0.22), rgba(70,35,0,0.22) 12.5%, rgba(255,250,220,0.22) 25%, rgba(70,35,0,0.22) 37.5%, rgba(255,250,220,0.22) 50%, rgba(70,35,0,0.22) 62.5%, rgba(255,250,220,0.22) 75%, rgba(70,35,0,0.22) 87.5%, rgba(255,250,220,0.22))',
        denoms: { 10: ['#E8BE4E', '#7A5208', '#2E1A00'], 50: ['#F2C440', '#8A5A00', '#2E1A00'], 100: ['#E3A41C', '#FFF0B8', '#2E1A00'], 500: ['#C98A0E', '#FFF0B8', '#2E1A00'], '1k': ['#A86E08', '#FFE38A', '#FFFFFF'], '5k': ['#7A4E00', '#FFD54A', '#FFFFFF'] } }
    ];
  }
  themeStyle(t) {
    return '--felt-hi: ' + t.felt[0] + '; --felt: ' + t.felt[1] + '; --felt-lo: ' + t.felt[2] + '; ' +
      t.rail.map((c, i) => '--rail-' + (i + 1) + ': ' + c + '; ').join('') +
      '--trim: ' + t.trim + '; --rail-glow: ' + (t.glow || 'transparent') + ';';
  }
  chipStyle(c) {
    let out = '--chip-inlay: ' + c.inlay + '; --chip-sheen: ' + (c.sheen || 'none') + '; ';
    Object.keys(c.denoms).forEach((k) => {
      const d = c.denoms[k];
      out += '--chip-' + k + ': ' + d[0] + '; --chip-' + k + '-e: ' + d[1] + '; --chip-' + k + '-t: ' + d[2] + '; ';
    });
    return out;
  }
  view(list, ownedKey, onKey, kind) {
    const s = this.state;
    return list.map((x) => {
      const owned = s[ownedKey].indexOf(x.id) !== -1 || x.price === 0;
      const on = s[onKey] === x.id;
      const where = kind === 'theme' ? 'Open Blackjack, Poker, Roulette or 3 Card Poker to see it.' : 'You\u2019ll see them on every table.';
      return Object.assign({}, x, {
        price: x.price.toLocaleString('en-GB'),
        vars: kind === 'theme' ? this.themeStyle(x) : this.chipStyle(x),
        sample: kind === 'chip' ? [['10', '10'], ['100', '100'], ['1k', '1K'], ['5k', '5K']].map((p, i) => ({ cls: 'chip-' + p[0], label: p[1], left: (i * 34) + 'px' })) : [],
        border: on ? '2px solid #FFC93C' : '1px solid #5A3C16',
        shine: x.shiny ? 'shiny' : 'matte',
        premium: !!x.shiny,
        isEquipped: on,
        isOwned: owned && !on,
        canBuy: !owned && x.price <= s.balance,
        cantAfford: !owned && x.price > s.balance,
        use: () => this.setState({ [onKey]: x.id, flash: x.name + ' is on. ' + where }),
        buy: () => {
          const st = this.state;
          if (st[ownedKey].indexOf(x.id) !== -1 || x.price > st.balance) return;
          this.setState({
            balance: st.balance - x.price,
            [ownedKey]: st[ownedKey].concat([x.id]),
            [onKey]: x.id,
            flash: 'Bought ' + x.name + ' for ' + x.price.toLocaleString('en-GB') + '. It\u2019s on now. ' + where
          });
        }
      });
    });
  }
  renderVals() {
    const s = this.state;
    const themesOn = s.tab === 'themes';
    const themes = this.themeList(), chips = this.chipList();
    const tName = (themes.find((x) => x.id === s.themeOn) || themes[0]).name;
    const cName = (chips.find((x) => x.id === s.chipOn) || chips[0]).name;
    return {
      balance: s.balance.toLocaleString('en-GB'),
      themesOn: themesOn,
      chipsOn: !themesOn,
      themesBg: themesOn ? '#FFC93C' : 'transparent',
      themesFg: themesOn ? '#1A1405' : '#E8D6B0',
      chipsBg: themesOn ? 'transparent' : '#FFC93C',
      chipsFg: themesOn ? '#E8D6B0' : '#1A1405',
      tabNote: themesOn ? 'Themes change the felt and rails on Blackjack, Poker, Roulette and 3 Card Poker.' : 'Chip designs change every chip you bet with, in every table game.',
      flashText: s.flash || ('In use: ' + tName + ' tables · ' + cName + ' chips'),
      flashBg: s.flash ? '#FFC93C' : '#1C1108',
      flashFg: s.flash ? '#1A1405' : '#E8D6B0',
      showThemes: () => this.setState({ tab: 'themes', flash: '' }),
      showChips: () => this.setState({ tab: 'chips', flash: '' }),
      themes: this.view(themes, 'ownedThemes', 'themeOn', 'theme'),
      chips: this.view(chips, 'ownedChips', 'chipOn', 'chip')
    };
  }
}

return Component;
} };

APP.screens["Settings"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; gap: 8px; padding: 20px 20px 8px\">\n    <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n    </a>\n    <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Settings</h1>\n  </header>\n\n  <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 8px 20px 20px; display: flex; flex-direction: column; gap: 14px\">\n    <a href=\"Settings.dc.html\" style=\"display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 18px; background: #24160B; border: 1px solid #5A3C16\">\n      <div style=\"width: 48px; height: 48px; border-radius: 24px; background: #3B2A8C; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 18px; flex-shrink: 0\">P1</div>\n      <div style=\"flex: 1\">\n        <div style=\"font-weight: 700; font-size: 16px\">Player 1</div>\n        <div style=\"font-size: 13px; color: #D2BC92\">Change name and avatar</div>\n      </div>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#D2BC92\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"></path></svg>\n    </a>\n\n    <a href=\"Accessibility.dc.html\" style=\"display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 18px; background: #3A1A12; border: 2px solid #FFC93C\">\n      <div style=\"width: 48px; height: 48px; border-radius: 24px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; justify-content: center; flex-shrink: 0\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"4.5\" r=\"1.8\"></circle><path d=\"M5 8.5l7 1.5 7-1.5M12 10v5l-3 6M12 15l3 6\"></path></svg>\n      </div>\n      <div style=\"flex: 1\">\n        <div style=\"font-weight: 700; font-size: 16px\">Accessibility</div>\n        <div style=\"font-size: 13px; line-height: 1.35; color: #E8D6B0\">Dyslexia-friendly text, bigger text, colour-blind cards and more</div>\n      </div>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFC93C\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"></path></svg>\n    </a>\n\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Sound</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{sfx.on}}\" onClick=\"{{sfx.toggle}}\" style=\"width: 100%; min-height: 52px; padding: 0 14px; border: 0; background: transparent; color: #FFF4DC; display: flex; align-items: center; justify-content: space-between; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer; text-align: left\">Sound effects<span style=\"width: 50px; height: 30px; border-radius: 15px; background: {{sfx.track}}; display: flex; align-items: center; justify-content: {{sfx.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <div style=\"padding: 10px 14px 14px; border-top: 1px solid #4A3214; display: flex; flex-direction: column; gap: 6px\">\n          <label for=\"music\" style=\"font-size: 16px; font-weight: 500\">Music volume</label>\n          <input id=\"music\" type=\"range\" min=\"0\" max=\"100\" value=\"{{music}}\" onChange=\"{{setMusic}}\" style=\"width: 100%; height: 28px; margin: 0; accent-color: #FFC93C\">\n        </div>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{vibe.on}}\" onClick=\"{{vibe.toggle}}\" style=\"width: 100%; min-height: 52px; padding: 0 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; justify-content: space-between; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer; text-align: left\">Vibration<span style=\"width: 50px; height: 30px; border-radius: 15px; background: {{vibe.track}}; display: flex; align-items: center; justify-content: {{vibe.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n      </div>\n    </section>\n\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Gameplay</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <div style=\"padding: 12px 14px; display: flex; flex-direction: column; gap: 8px\">\n          <span id=\"speed\" style=\"font-size: 16px; font-weight: 500\">Card and wheel speed</span>\n          <div role=\"radiogroup\" aria-labelledby=\"speed\" style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 3px; border-radius: 22px; background: #140B05\">\n            <sc-for list=\"{{speeds}}\" as=\"s\" hint-placeholder-count=\"3\">\n              <button type=\"button\" role=\"radio\" aria-checked=\"{{s.on}}\" onClick=\"{{s.pick}}\" style=\"height: 38px; border: 0; border-radius: 19px; background: {{s.bg}}; color: {{s.fg}}; font: 700 14px Inter, system-ui, sans-serif; cursor: pointer\">{{s.label}}</button>\n            </sc-for>\n          </div>\n        </div>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{confirm.on}}\" onClick=\"{{confirm.toggle}}\" style=\"width: 100%; min-height: 52px; padding: 0 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; justify-content: space-between; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer; text-align: left\">Ask before big bets<span style=\"width: 50px; height: 30px; border-radius: 15px; background: {{confirm.track}}; display: flex; align-items: center; justify-content: {{confirm.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{breaks.on}}\" onClick=\"{{breaks.toggle}}\" style=\"width: 100%; min-height: 52px; padding: 0 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; justify-content: space-between; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer; text-align: left\">Break reminder every hour<span style=\"width: 50px; height: 30px; border-radius: 15px; background: {{breaks.track}}; display: flex; align-items: center; justify-content: {{breaks.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{restock.on}}\" onClick=\"{{restock.toggle}}\" style=\"width: 100%; min-height: 52px; padding: 0 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; justify-content: space-between; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer; text-align: left\">Tell me when chips restock<span style=\"width: 50px; height: 30px; border-radius: 15px; background: {{restock.track}}; display: flex; align-items: center; justify-content: {{restock.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n      </div>\n    </section>\n\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">More</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <a href=\"Settings.dc.html\" style=\"min-height: 52px; padding: 0 14px; display: flex; align-items: center; justify-content: space-between; font-size: 16px; font-weight: 500\">Language<span style=\"color: #D2BC92; font-size: 15px\">English</span></a>\n        <a href=\"Settings.dc.html\" style=\"min-height: 52px; padding: 0 14px; border-top: 1px solid #4A3214; display: flex; align-items: center; justify-content: space-between; font-size: 16px; font-weight: 500\">How to play each game<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#D2BC92\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"></path></svg></a>\n        <a href=\"Settings.dc.html\" style=\"min-height: 52px; padding: 0 14px; border-top: 1px solid #4A3214; display: flex; align-items: center; justify-content: space-between; font-size: 16px; font-weight: 500\">Privacy and data<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#D2BC92\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"></path></svg></a>\n        <a href=\"Admin.dc.html\" style=\"min-height: 52px; padding: 0 14px; border-top: 1px solid #4A3214; display: flex; align-items: center; gap: 12px; font-size: 16px; font-weight: 500\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFC93C\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"></path></svg><span style=\"flex: 1\">Admin code</span><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#D2BC92\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"></path></svg></a>\n      </div>\n    </section>\n  </div>\n\n  <nav aria-label=\"Main\" style=\"flex-shrink: 0; display: flex; justify-content: space-around; padding: 8px 8px 22px; background: #1C1108; border-top: 1px solid #4A3214\">\n    <a href=\"Main.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg>Lobby</a>\n    <a href=\"Shop.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg>Shop</a>\n    <a href=\"DailyChips.dc.html\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #D2BC92; font-size: 12px; font-weight: 600\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"></rect><path d=\"M5 13v8h14v-8M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z\"></path></svg>Daily</a>\n    <a href=\"Settings.dc.html\" aria-current=\"page\" style=\"min-width: 64px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; color: #FFC93C; font-size: 12px; font-weight: 700\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12\"></path><circle cx=\"16\" cy=\"6\" r=\"2\"></circle><circle cx=\"10\" cy=\"12\" r=\"2\"></circle><circle cx=\"18\" cy=\"18\" r=\"2\"></circle></svg>Settings</a>\n  </nav>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sfx: true, vibe: true, confirm: true, breaks: true, restock: true, speed: 'normal', music: 60 };
  }
  sw(key) {
    const on = this.state[key];
    return {
      on: on,
      track: on ? '#D99A12' : '#5A4630',
      side: on ? 'flex-end' : 'flex-start',
      toggle: () => this.setState({ [key]: !this.state[key] })
    };
  }
  renderVals() {
    const speeds = [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']].map((p) => {
      const on = this.state.speed === p[0];
      return {
        label: p[1],
        on: on,
        bg: on ? '#FFC93C' : 'transparent',
        fg: on ? '#1A1405' : '#E8D6B0',
        pick: () => this.setState({ speed: p[0] })
      };
    });
    return {
      sfx: this.sw('sfx'),
      vibe: this.sw('vibe'),
      confirm: this.sw('confirm'),
      breaks: this.sw('breaks'),
      restock: this.sw('restock'),
      speeds: speeds,
      music: this.state.music,
      setMusic: (e) => this.setState({ music: Number(e.target.value) })
    };
  }
}

return Component;
} };

APP.screens["Accessibility"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; gap: 8px; padding: 20px 20px 8px\">\n    <a href=\"Settings.dc.html\" aria-label=\"Back to settings\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n    </a>\n    <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Accessibility</h1>\n  </header>\n\n  <section aria-label=\"Live preview\" style=\"margin: 8px 20px 0; padding: 14px; border-radius: 18px; background: {{pv.bg}}; border: {{pv.border}}; font-family: {{pv.font}}; color: {{pv.fg}}; letter-spacing: {{pv.tracking}}; word-spacing: {{pv.words}}; flex-shrink: 0\">\n    <div style=\"font-size: 11px; font-family: Inter, sans-serif; letter-spacing: 1px; text-transform: uppercase; font-weight: 700; color: {{pv.muted}}; margin-bottom: 8px\">Live preview</div>\n    <div style=\"display: flex; gap: 12px; align-items: center\">\n      <div style=\"display: flex; gap: 6px; flex-shrink: 0\">\n        <sc-for list=\"{{pv.cards}}\" as=\"c\" hint-placeholder-count=\"2\">\n          <div style=\"position: relative; width: 46px; height: 64px; box-sizing: border-box; border-radius: 6px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: {{pv.cardBorder}}; color: {{c.color}}; box-shadow: 0 6px 12px rgba(0,0,0,0.4)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 13px\">{{c.rank}}<svg width=\"9\" height=\"9\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></div>\n        </sc-for>\n      </div>\n      <p style=\"margin: 0; font-size: {{pv.size}}; line-height: {{pv.leading}}\">You have <strong>16</strong>. The dealer shows 10. Hit or stand?</p>\n    </div>\n    <sc-if value=\"{{readAloud.on}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"margin-top: 10px; display: flex; gap: 8px; align-items: center; font-size: 13px; font-family: Inter, sans-serif; color: {{pv.muted}}\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9v6h4l5 4V5L8 9z\"></path><path d=\"M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11\"></path></svg>\n        Reads out: \"Nine of clubs, seven of diamonds. 16.\"\n      </div>\n    </sc-if>\n  </section>\n\n  <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 14px 20px 24px; display: flex; flex-direction: column; gap: 14px\">\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Reading</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <div style=\"padding: 12px 14px; display: flex; flex-direction: column; gap: 8px\">\n          <span id=\"fontlabel\" style=\"font-size: 16px; font-weight: 600\">Reading font</span>\n          <div role=\"radiogroup\" aria-labelledby=\"fontlabel\" style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px\">\n            <sc-for list=\"{{fonts}}\" as=\"f\" hint-placeholder-count=\"3\">\n              <button type=\"button\" role=\"radio\" aria-checked=\"{{f.on}}\" onClick=\"{{f.pick}}\" style=\"min-height: 56px; padding: 6px 4px; border-radius: 12px; border: {{f.border}}; background: {{f.bg}}; color: #FFF4DC; font-family: {{f.family}}; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px\"><span style=\"font-size: 20px; font-weight: 600\">Aa</span><span style=\"font-size: 12px\">{{f.label}}</span></button>\n            </sc-for>\n          </div>\n          <span style=\"font-size: 13px; line-height: 1.4; color: #D2BC92\">Lexend and Hyperlegible are made to be easier to read, including for people with dyslexia.</span>\n        </div>\n        <div style=\"padding: 12px 14px; border-top: 1px solid #4A3214; display: flex; flex-direction: column; gap: 8px\">\n          <span id=\"sizelabel\" style=\"font-size: 16px; font-weight: 600\">Text size</span>\n          <div role=\"radiogroup\" aria-labelledby=\"sizelabel\" style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 3px; border-radius: 22px; background: #140B05\">\n            <sc-for list=\"{{sizes}}\" as=\"s\" hint-placeholder-count=\"4\">\n              <button type=\"button\" role=\"radio\" aria-checked=\"{{s.on}}\" aria-label=\"{{s.name}}\" onClick=\"{{s.pick}}\" style=\"height: 40px; border: 0; border-radius: 20px; background: {{s.bg}}; color: {{s.fg}}; font-family: Inter, sans-serif; font-weight: 700; font-size: {{s.glyph}}; cursor: pointer\">A</button>\n            </sc-for>\n          </div>\n        </div>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{spacing.on}}\" onClick=\"{{spacing.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">Wider letter and line spacing</span><span style=\"font-size: 13px; color: #D2BC92\">Gives words more room</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{spacing.track}}; display: flex; align-items: center; justify-content: {{spacing.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n      </div>\n    </section>\n\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Seeing</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{contrast.on}}\" onClick=\"{{contrast.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">High contrast</span><span style=\"font-size: 13px; color: #D2BC92\">Pure black and white with bold outlines</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{contrast.track}}; display: flex; align-items: center; justify-content: {{contrast.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{fourColour.on}}\" onClick=\"{{fourColour.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">Colour-blind friendly cards</span><span style=\"font-size: 13px; color: #D2BC92\">Each suit gets its own colour</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{fourColour.track}}; display: flex; align-items: center; justify-content: {{fourColour.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n      </div>\n    </section>\n\n    <section>\n      <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Motion and sound</h2>\n      <div style=\"border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; overflow: hidden\">\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{motion.on}}\" onClick=\"{{motion.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">Reduce motion</span><span style=\"font-size: 13px; color: #D2BC92\">No spinning, flashing or shaking</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{motion.track}}; display: flex; align-items: center; justify-content: {{motion.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{readAloud.on}}\" onClick=\"{{readAloud.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">Read cards and results aloud</span><span style=\"font-size: 13px; color: #D2BC92\">Works with screen readers too</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{readAloud.track}}; display: flex; align-items: center; justify-content: {{readAloud.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{captions.on}}\" onClick=\"{{captions.toggle}}\" style=\"width: 100%; padding: 12px 14px; border: 0; border-top: 1px solid #4A3214; background: transparent; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 16px; font-weight: 600\">Captions for sounds</span><span style=\"font-size: 13px; color: #D2BC92\">Shows \"Win!\" or \"Card dealt\" on screen</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{captions.track}}; display: flex; align-items: center; justify-content: {{captions.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n      </div>\n    </section>\n  </div>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      font: 'lexend', size: 'm',
      spacing: true, contrast: false, fourColour: false,
      motion: false, readAloud: false, captions: true
    };
  }
  sw(key) {
    const on = this.state[key];
    return {
      on: on,
      track: on ? '#D99A12' : '#5A4630',
      side: on ? 'flex-end' : 'flex-start',
      toggle: () => this.setState({ [key]: !this.state[key] })
    };
  }
  pipLayout(rank, path) {
    const L = 33, M = 50, R = 67;
    const maps = {
      '2': [[M, 22], [M, 78]],
      '3': [[M, 22], [M, 50], [M, 78]],
      '4': [[L, 22], [R, 22], [L, 78], [R, 78]],
      '5': [[L, 22], [R, 22], [M, 50], [L, 78], [R, 78]],
      '6': [[L, 22], [R, 22], [L, 50], [R, 50], [L, 78], [R, 78]],
      '7': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [L, 78], [R, 78]],
      '8': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [M, 64], [L, 78], [R, 78]],
      '9': [[L, 22], [R, 22], [L, 41], [R, 41], [M, 50], [L, 59], [R, 59], [L, 78], [R, 78]],
      '10': [[L, 22], [R, 22], [M, 32], [L, 41], [R, 41], [L, 59], [R, 59], [M, 68], [L, 78], [R, 78]]
    };
    if (rank === 'A') return [{ x: '50%', y: '50%', w: '42%', rot: '0deg', path: path }];
    return (maps[rank] || []).map((p) => ({ x: p[0] + '%', y: p[1] + '%', w: '19%', rot: p[1] > 50 ? '180deg' : '0deg', path: path }));
  }
  renderVals() {
    const s = this.state;
    const families = {
      standard: 'Inter, system-ui, sans-serif',
      lexend: 'Lexend, sans-serif',
      atkinson: "'Atkinson Hyperlegible', sans-serif"
    };
    const fonts = [['standard', 'Standard'], ['lexend', 'Lexend'], ['atkinson', 'Hyperlegible']].map((p) => {
      const on = s.font === p[0];
      return {
        label: p[1], on: on, family: families[p[0]],
        bg: on ? '#2A2F1E' : '#140B05',
        border: on ? '2px solid #FFC93C' : '2px solid #5A3C16',
        pick: () => this.setState({ font: p[0] })
      };
    });
    const sizeMap = { s: 14, m: 16, l: 19, xl: 22 };
    const sizes = [['s', 'Small text', 13], ['m', 'Medium text', 16], ['l', 'Large text', 19], ['xl', 'Extra large text', 22]].map((p) => {
      const on = s.size === p[0];
      return {
        name: p[1], glyph: p[2] + 'px', on: on,
        bg: on ? '#FFC93C' : 'transparent',
        fg: on ? '#1A1405' : '#E8D6B0',
        pick: () => this.setState({ size: p[0] })
      };
    });
    const club = 'M12 3a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM7 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM17 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM8 13l4-5 4 5zM11 13h2l1.5 8h-5z';
    const diamond = 'M12 2l8 10-8 10-8-10z';
    const hc = s.contrast;
    return {
      fonts: fonts,
      sizes: sizes,
      spacing: this.sw('spacing'),
      contrast: this.sw('contrast'),
      fourColour: this.sw('fourColour'),
      motion: this.sw('motion'),
      readAloud: this.sw('readAloud'),
      captions: this.sw('captions'),
      pv: {
        bg: hc ? '#000000' : '#0F6B47',
        border: hc ? '2px solid #FFFFFF' : '1px solid #0F6B47',
        fg: '#FFFFFF',
        muted: hc ? '#FFFFFF' : 'rgba(255,255,255,0.85)',
        font: families[s.font],
        size: sizeMap[s.size] + 'px',
        leading: s.spacing ? '1.65' : '1.35',
        tracking: s.spacing ? '0.05em' : 'normal',
        words: s.spacing ? '0.15em' : 'normal',
        cardBorder: hc ? '3px solid #000000' : '1px solid #DDDDDD',
        cards: [
          { rank: '9', path: club, pips: this.pipLayout('9', club), color: s.fourColour ? '#1B7F3B' : '#141414' },
          { rank: '7', path: diamond, pips: this.pipLayout('7', diamond), color: s.fourColour ? '#1F5FD1' : '#C8102E' }
        ]
      }
    };
  }
}

return Component;
} };

APP.screens["Admin"] = { template: "<div style=\"width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Settings.dc.html\" aria-label=\"Back to settings\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Admin</h1>\n    </div>\n    <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n      <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n      <span>{{balance}}</span>\n    </div>\n  </header>\n\n  <sc-if value=\"{{locked}}\" hint-placeholder-val=\"{{ true }}\">\n    <div style=\"flex: 1; min-height: 0; padding: 24px 20px; display: flex; flex-direction: column; gap: 16px\">\n      <div style=\"width: 72px; height: 72px; border-radius: 36px; background: #2E1C0C; border: 2px solid #5A3C16; display: flex; align-items: center; justify-content: center; align-self: center; color: #FFC93C\">\n        <svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"></path></svg>\n      </div>\n      <div style=\"text-align: center\">\n        <h2 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 22px\">Admin tools are locked</h2>\n        <p style=\"margin: 6px 0 0; font-size: 15px; line-height: 1.4; color: #E8D6B0\">Enter the admin code to add chips and unlock items.</p>\n      </div>\n      <label for=\"admincode\" style=\"font-size: 14px; font-weight: 600; color: #D2BC92\">Admin code</label>\n      <input id=\"admincode\" type=\"password\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" value=\"{{code}}\" onChange=\"{{typeCode}}\" style=\"height: 54px; padding: 0 16px; border-radius: 16px; border: 2px solid {{codeBorder}}; background: #140B05; color: #FFF4DC; font: 600 18px Inter, system-ui, sans-serif; letter-spacing: 2px; outline-color: #FFC93C\">\n      <sc-if value=\"{{wrong}}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; color: #FF9A9A\">That code isn't right. Try again.</p></sc-if>\n      <button type=\"button\" onClick=\"{{unlock}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">Unlock</button>\n    </div>\n  </sc-if>\n\n  <sc-if value=\"{{open}}\" hint-placeholder-val=\"{{ false }}\">\n    <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 8px 20px 20px; display: flex; flex-direction: column; gap: 14px\">\n      <div role=\"status\" style=\"min-height: 40px; padding: 10px 14px; box-sizing: border-box; border-radius: 14px; background: {{noteBg}}; color: {{noteFg}}; font-size: 14px; font-weight: 700; line-height: 1.35\">{{note}}</div>\n\n      <section>\n        <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Add chips</h2>\n        <div style=\"padding: 12px; border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; display: flex; flex-direction: column; gap: 10px\">\n          <div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px\">\n            <sc-for list=\"{{quick}}\" as=\"q\" hint-placeholder-count=\"3\">\n              <button type=\"button\" onClick=\"{{q.add}}\" style=\"height: 50px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">+{{q.label}}</button>\n            </sc-for>\n          </div>\n          <label for=\"amount\" style=\"font-size: 14px; font-weight: 600; color: #D2BC92\">Or type an amount</label>\n          <input id=\"amount\" type=\"number\" inputmode=\"numeric\" min=\"0\" step=\"1\" placeholder=\"e.g. 50000\" value=\"{{amount}}\" onChange=\"{{typeAmount}}\" style=\"height: 50px; padding: 0 14px; border-radius: 14px; border: 2px solid #5A3C16; background: #140B05; color: #FFF4DC; font: 600 17px Inter, system-ui, sans-serif\">\n          <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px\">\n            <button type=\"button\" onClick=\"{{addAmount}}\" style=\"height: 50px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">Add this</button>\n            <button type=\"button\" onClick=\"{{setAmount}}\" style=\"height: 50px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Set chips to this</button>\n          </div>\n        </div>\n      </section>\n\n      <section>\n        <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Free chips</h2>\n        <div style=\"padding: 12px; border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; display: flex; flex-direction: column; gap: 8px\">\n          <p style=\"margin: 0; font-size: 14px; color: #E8D6B0\">{{dailyLine}}</p>\n          <button type=\"button\" onClick=\"{{readyNow}}\" style=\"height: 50px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Make free chips ready now</button>\n        </div>\n      </section>\n\n      <section>\n        <h2 style=\"margin: 4px 4px 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #D2BC92\">Shop</h2>\n        <div style=\"padding: 12px; border-radius: 18px; background: #24160B; border: 1px solid #5A3C16; display: flex; flex-direction: column; gap: 8px\">\n          <button type=\"button\" onClick=\"{{unlockAll}}\" style=\"height: 50px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">Unlock every theme and chip design</button>\n          <button type=\"button\" onClick=\"{{resetShop}}\" style=\"height: 50px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Lock shop items again</button>\n        </div>\n      </section>\n\n      <button type=\"button\" onClick=\"{{lock}}\" style=\"height: 50px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Lock admin tools</button>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const app = this.app();
    this.state = { unlocked: app ? !!app.store.get('admin', false) : false, code: '', wrong: false, amount: '', note: '', previewBalance: 12450 };
  }
  app() {
    return typeof APP !== 'undefined' && APP.Bank ? APP : null;
  }
  // the code is checked against a scrambled copy, so it isn't written out in the app's files
  scramble(str) {
    let h1 = 0xdeadbeef ^ 7, h2 = 0x41c6ce57 ^ 7;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  balance() {
    const app = this.app();
    return app ? app.Bank.balance : this.state.previewBalance;
  }
  setBalance(v, note) {
    const app = this.app();
    const cap = app ? app.Bank.max : 1000000000000000;
    if (v > cap) { v = cap; note = 'That\u2019s the most chips the app can hold: ' + cap.toLocaleString('en-GB') + '.'; }
    v = Math.max(0, Math.round(v));
    if (app) app.Bank.set(v);
    this.setState({ previewBalance: v, note: note });
  }
  shopItems(list) {
    return list.map((x) => x.id);
  }
  renderVals() {
    const s = this.state;
    const app = this.app();
    const fmt = (n) => Math.round(n).toLocaleString('en-GB');
    // the typed amount is read when the button is pressed, so a fast tap straight after typing still uses it
    const readAmount = () => {
      const raw = String(this.state.amount == null ? '' : this.state.amount).trim();
      const amount = Math.floor(Number(raw));
      const problem = raw === '' || !isFinite(amount) ? 'Type an amount first.'
        : (amount < 0 ? 'Use a number of 0 or more.' : (amount > 1000000000000 ? 'The most you can use at once is 1,000,000,000,000.' : ''));
      return { amount: amount, problem: problem };
    };
    let dailyLine = 'Free chips are ready to claim.';
    if (app && !app.Bank.ready()) {
      const left = app.Bank.msLeft();
      dailyLine = 'Next free chips in ' + Math.floor(left / 3600000) + 'h ' + Math.floor(left % 3600000 / 60000) + 'm.';
    }
    const shopChange = (unlock) => {
      if (!app) { this.setState({ note: unlock ? 'Every shop item is unlocked.' : 'Shop items are locked again.' }); return; }
      const saved = app.store.get('screen:Shop', null) || {};
      const L = app.looks();
      const next = Object.assign({}, saved, unlock
        ? { ownedThemes: this.shopItems(L.themes), ownedChips: this.shopItems(L.chips) }
        : { ownedThemes: ['classic'], ownedChips: ['classic'], themeOn: 'classic', chipOn: 'classic' });
      delete next.balance;
      app.store.set('screen:Shop', next);
      app.forget('Shop');
      app.applyLook();
      this.setState({ note: unlock ? 'Every theme and chip design is unlocked. Pick them in the Shop.' : 'Shop items are locked again and the classic look is back on.' });
    };
    return {
      balance: fmt(this.balance()),
      locked: !s.unlocked,
      open: !!s.unlocked,
      code: s.code,
      wrong: s.wrong,
      codeBorder: s.wrong ? '#FF6B6B' : '#5A3C16',
      typeCode: (e) => this.setState({ code: e.target.value, wrong: false }),
      unlock: () => {
        const tried = String(this.state.code || '').trim().toLowerCase();
        if (this.scramble(tried) !== '1zzgsqvmloy') { this.setState({ wrong: true }); return; }
        if (app) app.store.set('admin', true);
        this.setState({ unlocked: true, code: '', wrong: false, note: 'Admin tools unlocked.' });
      },
      lock: () => {
        if (app) app.store.set('admin', false);
        this.setState({ unlocked: false, note: '', amount: '' });
      },
      note: s.note || 'Changes save straight away.',
      noteBg: s.note ? '#FFC93C' : '#1C1108',
      noteFg: s.note ? '#1A1405' : '#E8D6B0',
      quick: [10000, 100000, 1000000].map((v) => ({
        label: v >= 1000000 ? '1M' : (v / 1000) + 'K',
        add: () => this.setBalance(this.balance() + v, 'Added ' + fmt(v) + ' chips.')
      })),
      amount: s.amount,
      typeAmount: (e) => this.setState({ amount: e.target.value }),
      addAmount: () => {
        const r = readAmount();
        if (r.problem || r.amount === 0) { this.setState({ note: r.problem || 'Type an amount bigger than 0.' }); return; }
        this.setBalance(this.balance() + r.amount, 'Added ' + fmt(r.amount) + ' chips.');
      },
      setAmount: () => {
        const r = readAmount();
        if (r.problem) { this.setState({ note: r.problem }); return; }
        this.setBalance(r.amount, 'Chips set to ' + fmt(r.amount) + '.');
      },
      dailyLine: dailyLine,
      readyNow: () => {
        if (app) app.Bank.resetTimer();
        this.setState({ note: 'Free chips are ready. Claim them on the Daily page.' });
      },
      unlockAll: () => shopChange(true),
      resetShop: () => shopChange(false)
    };
  }
}

return Component;
} };

APP.screens["Blackjack"] = { template: "<div style=\"position: relative; width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Blackjack</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <button type=\"button\" onClick=\"{{openHelp}}\" aria-label=\"How to play\" title=\"How to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 700 21px Georgia, 'Times New Roman', serif; cursor: pointer\">?</button>\n      <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n        <span>{{balance}}</span>\n      </div>\n    </div>\n  </header>\n\n  <section aria-label=\"Table\" class=\"table-rail\" style=\"--rail-w: 12px; position: relative; flex: 1; min-height: 0; margin: 8px 12px 0; border-radius: 28px; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi, #1F8F5E) 0%, var(--felt, #0F6B47) 45%, var(--felt-lo, #07402A) 100%) padding-box, linear-gradient(175deg, var(--rail-1, #7A4020) 0%, var(--rail-2, #3A1A0C) 18%, var(--rail-3, #1E0C05) 50%, var(--rail-4, #3A1A0C) 82%, var(--rail-5, #5A2E14) 100%) border-box; border: 12px solid transparent; isolation: isolate; box-shadow: inset 0 0 0 2px var(--trim, rgba(232,168,28,0.85)), 0 0 0 2px #0A0400, 0 0 18px var(--rail-glow, transparent), inset 0 14px 30px rgba(0,0,0,0.35), 0 10px 24px rgba(0,0,0,0.55); display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 18px 14px 22px\">\n    <div class=\"tex-felt\" aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none\"></div>\n    <div style=\"display: flex; flex-direction: column; align-items: center; gap: 10px\">\n      <div style=\"display: flex; align-items: center; gap: 8px; min-height: 26px; font-size: 14px; font-weight: 600\">Dealer <sc-if value=\"{{showDealerTotal}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"min-width: 32px; height: 26px; padding: 0 8px; box-sizing: border-box; border-radius: 13px; background: rgba(0,0,0,0.35); display: inline-flex; align-items: center; justify-content: center; font-weight: 800\">{{dealerTotal}}</span></sc-if></div>\n      <div style=\"display: flex\">\n        <sc-if value=\"{{betting}}\" hint-placeholder-val=\"{{ false }}\">\n          <div aria-hidden=\"true\" style=\"display: flex; gap: 8px\"><div style=\"width: 64px; height: 90px; box-sizing: border-box; border-radius: 9px; border: 2px dashed rgba(243,220,154,0.35)\"></div><div style=\"width: 64px; height: 90px; box-sizing: border-box; border-radius: 9px; border: 2px dashed rgba(243,220,154,0.35)\"></div></div>\n        </sc-if>\n        <sc-for list=\"{{dealer}}\" as=\"c\" hint-placeholder-count=\"2\">\n          <sc-if value=\"{{c.hidden}}\" hint-placeholder-val=\"{{ false }}\">\n            <div aria-label=\"Face-down card\" style=\"flex-shrink: 0; margin-left: {{c.ml}}; width: 64px; height: 90px; box-sizing: border-box; border-radius: 9px; border: 4px solid #FFFFFF; background: repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), #A3172B; box-shadow: inset 0 0 0 2px #A3172B, 0 8px 16px rgba(0,0,0,0.45); box-shadow: 0 6px 14px rgba(0,0,0,0.35)\"></div>\n          </sc-if>\n          <sc-if value=\"{{c.face}}\" hint-placeholder-val=\"{{ true }}\">\n            <div style=\"position: relative; flex-shrink: 0; margin-left: {{c.ml}}; width: 64px; height: 90px; box-sizing: border-box; border-radius: 8px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 1px solid #D6CDBA; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 17px\">{{c.rank}}<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 24px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 17px\">{{c.rank}}<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n          </sc-if>\n        </sc-for>\n      </div>\n    </div>\n\n    <svg viewBox=\"0 0 340 96\" width=\"100%\" role=\"img\" aria-label=\"Blackjack pays 3 to 2. Dealer must stand on all 17s. Insurance pays 2 to 1\" style=\"display: block; max-width: 340px\">\n      <defs><path id=\"bjA\" d=\"M 18 58 Q 170 -14 322 58\"></path><path id=\"bjB\" d=\"M 40 74 Q 170 12 300 74\"></path><path id=\"bjC\" d=\"M 30 92 Q 170 30 310 92\"></path></defs>\n      <text font-family=\"Georgia, 'Times New Roman', serif\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"#F3DC9A\" text-anchor=\"middle\"><textPath href=\"#bjA\" startOffset=\"50%\">BLACKJACK PAYS 3 TO 2</textPath></text>\n      <text font-family=\"Georgia, 'Times New Roman', serif\" font-size=\"9.5\" letter-spacing=\"1\" fill=\"#E9F2EC\" text-anchor=\"middle\"><textPath href=\"#bjB\" startOffset=\"50%\">DEALER MUST STAND ON ALL 17s</textPath></text>\n      <path d=\"M 30 89 Q 170 27 310 89\" fill=\"none\" stroke=\"#F3DC9A\" stroke-width=\"16\" stroke-opacity=\"0.16\"></path>\n      <text font-family=\"Georgia, 'Times New Roman', serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2\" fill=\"#F3DC9A\" text-anchor=\"middle\"><textPath href=\"#bjC\" startOffset=\"50%\">INSURANCE PAYS 2 TO 1</textPath></text>\n    </svg>\n\n    <sc-if value=\"{{betting}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"display: flex; flex-direction: column; align-items: center; gap: 10px; padding-bottom: 4px\">\n        <div aria-label=\"{{betAria}}\" style=\"position: relative; width: 104px; height: 104px; box-sizing: border-box; border-radius: 50%; border: 2px solid #F3DC9A; box-shadow: inset 0 0 0 6px rgba(243,220,154,0.1); display: flex; align-items: center; justify-content: center\">\n          <sc-if value=\"{{noBet}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-family: Georgia, 'Times New Roman', serif; font-size: 14px; font-weight: 700; letter-spacing: 2px; color: #F3DC9A\">BET</span></sc-if>\n          <sc-for list=\"{{stack}}\" as=\"k\" hint-placeholder-count=\"2\">\n            <span class=\"chip {{k.cls}}\" style=\"position: absolute; left: 50%; top: 50%; width: 60px; height: 60px; margin: {{k.margin}}; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.45); box-shadow: 0 3px 0 rgba(0,0,0,0.45), 0 6px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; text-shadow: 0 1px 1px rgba(0,0,0,0.3)\">{{k.label}}</span>\n          </sc-for>\n        </div>\n        <span style=\"height: 30px; padding: 0 14px; border-radius: 15px; background: {{betPillBg}}; color: {{betPillFg}}; display: inline-flex; align-items: center; font-weight: 800; font-size: 14px; white-space: nowrap\">{{betPill}}</span>\n        <span style=\"font-family: Georgia, 'Times New Roman', serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; color: #F3DC9A; text-transform: uppercase\">Table limits 10 to 100,000</span>\n      </div>\n    </sc-if>\n    <div style=\"display: flex; gap: 12px; justify-content: center; width: 100%\">\n      <sc-for list=\"{{hands}}\" as=\"h\" hint-placeholder-count=\"1\">\n        <div style=\"display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 6px; border-radius: 14px; outline: {{h.ring}}; outline-offset: 2px\">\n          <div style=\"display: flex\">\n            <sc-for list=\"{{h.cards}}\" as=\"c\" hint-placeholder-count=\"2\">\n          <div style=\"position: relative; flex-shrink: 0; margin-left: {{c.ml}}; width: 64px; height: 90px; box-sizing: border-box; border-radius: 8px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 1px solid #D6CDBA; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 17px\">{{c.rank}}<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 24px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 17px\">{{c.rank}}<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n            </sc-for>\n          </div>\n          <div style=\"display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; max-width: 170px\">\n            <span style=\"height: 30px; padding: 0 12px; border-radius: 15px; background: #FFFFFF; color: #141414; display: inline-flex; align-items: center; font-weight: 800; font-size: 14px; white-space: nowrap\">{{h.label}}</span>\n            <span aria-label=\"Your bet: {{h.bet}} chips\" style=\"position: relative; width: 56px; height: 56px; box-sizing: border-box; border-radius: 50%; border: 2px solid #F3DC9A; display: inline-flex; align-items: center; justify-content: center\"><span class=\"chip {{h.cls}}\" style=\"position: absolute; left: 50%; top: 50%; width: 38px; height: 38px; margin: -15px 0 0 -19px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); filter: brightness(0.55)\"></span><span class=\"chip {{h.cls}}\" style=\"position: absolute; left: 50%; top: 50%; width: 38px; height: 38px; margin: -19px 0 0 -19px; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; text-shadow: 0 1px 1px rgba(0,0,0,0.35)\">{{h.betLabel}}</span></span>\n          </div>\n        </div>\n      </sc-for>\n    </div>\n\n    <sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"position: absolute; left: 24px; right: 24px; top: 50%; transform: translateY(-50%); padding: 18px; border-radius: 20px; background: {{resultBg}}; color: {{resultFg}}; text-align: center; box-shadow: 0 12px 30px rgba(0,0,0,0.45)\">\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 30px\">{{resultTitle}}</div>\n        <div style=\"font-size: 15px; margin-top: 4px\">{{resultLine}}</div>\n      </div>\n    </sc-if>\n  </section>\n\n  <div style=\"flex-shrink: 0; padding: 12px 20px 26px; display: flex; flex-direction: column; gap: 10px\">\n    <sc-if value=\"{{broke}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: #2E1C0C; border: 1px solid #8A6A2A\">\n        <div style=\"flex: 1; min-width: 0; font-size: 14px; line-height: 1.35\"><strong style=\"color: #FFC93C\">You're out of chips.</strong><br><span style=\"color: #E8D6B0\">{{restockText}}</span></div>\n        <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; display: flex; align-items: center; font-weight: 800; font-size: 15px\">Get chips</a>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{showChips}}\" hint-placeholder-val=\"{{ true }}\">\n      <div role=\"group\" aria-label=\"Chips. Tap to add to your bet\" style=\"display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); justify-items: center\">\n        <sc-for list=\"{{chipRow}}\" as=\"b\" hint-placeholder-count=\"6\">\n          <button type=\"button\" class=\"chip {{b.cls}}\" aria-label=\"{{b.aria}}\" onClick=\"{{b.add}}\" disabled=\"{{b.off}}\" style=\"width: 50px; height: 50px; padding: 0; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.45); box-shadow: 0 3px 0 rgba(0,0,0,0.5); font: 800 12px Inter, system-ui, sans-serif; text-shadow: 0 1px 1px rgba(0,0,0,0.3); cursor: pointer; opacity: {{b.opacity}}\">{{b.label}}</button>\n        </sc-for>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{betting}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 8px\">\n        <button type=\"button\" onClick=\"{{clearBet}}\" style=\"height: 54px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 16px Inter, system-ui, sans-serif; cursor: pointer\">Clear</button>\n        <button type=\"button\" onClick=\"{{deal}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: {{dealBg}}; color: {{dealFg}}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">{{dealLabel}}</button>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{playing}}\" hint-placeholder-val=\"{{ true }}\">\n      <div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px\">\n        <button type=\"button\" onClick=\"{{hit}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">Hit</button>\n        <button type=\"button\" onClick=\"{{stand}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: #FFF4DC; color: #141414; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">Stand</button>\n        <button type=\"button\" onClick=\"{{double}}\" disabled=\"{{canDoubleNot}}\" style=\"height: 54px; border: 2px solid {{dblBorder}}; border-radius: 16px; background: transparent; color: {{dblFg}}; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Double</button>\n        <button type=\"button\" onClick=\"{{split}}\" disabled=\"{{canSplitNot}}\" title=\"Split a pair into two hands\" style=\"height: 54px; border: 2px solid {{splBorder}}; border-radius: 16px; background: transparent; color: {{splFg}}; cursor: pointer; font: 700 15px Inter, system-ui, sans-serif\">Split</button>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{insuring}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"display: flex; flex-direction: column; gap: 8px\">\n        <p style=\"margin: 0; font-size: 14px; text-align: center; color: #E8D6B0\">Dealer shows an Ace. Take insurance for {{insuranceCost}}? It pays 2 to 1 if the dealer has blackjack.</p>\n        <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px\">\n          <button type=\"button\" onClick=\"{{skipInsurance}}\" style=\"height: 54px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 16px Inter, system-ui, sans-serif; cursor: pointer\">No thanks</button>\n          <button type=\"button\" onClick=\"{{takeInsurance}}\" disabled=\"{{insureOff}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: {{insureBg}}; color: {{insureFg}}; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">{{insureLabel}}</button>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"display: flex; flex-direction: column; gap: 6px\">\n        <button type=\"button\" onClick=\"{{again}}\" disabled=\"{{againOff}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: {{againBg}}; color: {{againFg}}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">{{againLabel}}</button>\n        <p style=\"margin: 0; font-size: 13px; text-align: center; color: #D2BC92\">Or tap a chip above to make a new bet</p>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{notice}}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 13px; text-align: center; color: #FF9A9A\">{{notice}}</p></sc-if>\n  </div>\n  <sc-if value=\"{{showHelp}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-modal=\"true\" aria-label=\"How to play Blackjack\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(12,6,2,0.96); display: flex; flex-direction: column\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 20px 12px; border-bottom: 1px solid #5A3C16\">\n        <div><div style=\"font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #D2BC92\">How to play</div><h2 class=\"gold-text\" style=\"margin: 2px 0 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">Blackjack</h2></div>\n        <button type=\"button\" onClick=\"{{closeHelp}}\" aria-label=\"Close how to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 18px; font-size: 15px; line-height: 1.5; color: #F2E6CC\">\n        <p style=\"margin: 0; font-size: 16px; color: #FFF4DC\">Beat the dealer by getting closer to 21 than they do, without going over.</p>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Card values</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Number cards are worth their number.</li>\n            <li>Jack, Queen and King are worth 10.</li>\n            <li>An Ace is worth 11, or 1 if 11 would take you over 21. A hand counting an Ace as 11 is called \"soft\".</li>\n          </ul>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How a hand works</h3>\n          <ol style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>The table takes bets from 10 up to 100,000 a hand.</li>\n            <li>Tap the chips at the bottom to build your bet. Each chip moves from your total onto the table. <strong>Clear</strong> gives them back.</li>\n            <li>Press <strong>Deal</strong> when your bet is ready.</li>\n            <li>You get two cards face up. The dealer gets one face up and one face down.</li>\n            <li>Press <strong>Hit</strong> to take another card, or <strong>Stand</strong> to keep your total. Go over 21 and you bust, which loses straight away.</li>\n            <li><strong>Double</strong> doubles your bet. You get exactly one more card, then you stand.</li>\n            <li><strong>Split</strong> works when your first two cards have the same value. They become two hands, each with its own bet.</li>\n            <li>The dealer turns over their card. They must take cards on 16 or less and stop on 17 or more.</li>\n            <li>After a hand, press <strong>Same bet again</strong>, or tap chips to make a new bet.</li>\n          </ol>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Insurance</h3>\n          <p style=\"margin: 0\">If the dealer shows an Ace, you can pay half your bet as insurance. It pays 2 to 1 if the dealer has blackjack. Most players skip it.</p>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Payouts</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Blackjack: an Ace and a 10, J, Q or K as your first two cards</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">3 to 2</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Beat the dealer</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Same total as the dealer (a push)</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Bet back</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Insurance when the dealer has blackjack</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">2 to 1</span></div>\n          </div>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Simple tips</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Always split Aces and 8s.</li>\n            <li>Double down on 11.</li>\n            <li>With 12 to 16, stand if the dealer shows 2 to 6 and hit if they show 7 or more.</li>\n            <li>Played well, the house edge is only about 0.5%.</li>\n          </ul>\n        </section>\n      </div>\n      <div style=\"padding: 12px 20px 26px; border-top: 1px solid #5A3C16\"><button type=\"button\" onClick=\"{{closeHelp}}\" style=\"width: 100%; height: 52px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Got it, let's play</button></div>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign(this.fresh(12300), { bet: 150 });
  }
  // a clear table waiting for your bet
  fresh(balance, keep) {
    return Object.assign({
      phase: 'bet', balance: balance, bet: 0, lastBet: 0, shoe: [],
      hands: [], active: 0, dealer: [], reveal: false, insurance: 0, outcome: null, notice: ''
    }, keep || {});
  }
  denoms() {
    return [10, 50, 100, 500, 1000, 5000];
  }
  limits() {
    return { min: 10, max: 100000 };
  }
  // asks first for a big bet when "Ask before big bets" is on (only inside the app)
  ask(amount, have, go) {
    if (typeof APP !== 'undefined' && APP.confirmBet) APP.confirmBet(amount, have, go); else go();
  }
  chipKey(v) {
    return v >= 1000 ? (v / 1000) + 'k' : String(v);
  }
  chipFor(amount) {
    let k = 10;
    this.denoms().forEach((d) => { if (amount >= d) k = d; });
    return 'chip-' + this.chipKey(k);
  }
  short(n) {
    if (n >= 1000000) return Number((n / 1000000).toFixed(2)) + 'M';
    if (n >= 1000) return Number((n / 1000).toFixed(2)) + 'K';
    return String(n);
  }
  // the fewest chips that make up a bet, biggest at the bottom, at most five in the pile
  stackFor(amount) {
    const out = [];
    let left = amount;
    this.denoms().slice().reverse().forEach((d) => { while (left >= d && out.length < 5) { out.push(d); left -= d; } });
    return out;
  }
  addChip(v) {
    const st = this.state;
    if (st.phase !== 'bet' && st.phase !== 'done') return;
    if (v > st.balance) { this.setState({ notice: 'Not enough chips for a ' + v.toLocaleString('en-GB') + ' chip' }); return; }
    if (st.phase === 'bet' && st.bet + v > this.limits().max) { this.setState({ notice: 'The table limit is ' + this.limits().max.toLocaleString('en-GB') + ' a hand' }); return; }
    if (st.phase === 'done') {
      this.setState(this.fresh(st.balance - v, { bet: v, lastBet: st.lastBet, shoe: st.shoe }));
      return;
    }
    this.setState({ bet: st.bet + v, balance: st.balance - v, notice: '' });
  }
  rand(n) {
    const c = typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues ? window.crypto : null;
    if (!c) return Math.floor(Math.random() * n);
    const buf = new Uint32Array(1);
    const limit = Math.floor(4294967296 / n) * n;
    let x;
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }
  shuffled(decks) {
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const cards = [];
    for (let d = 0; d < decks; d++) ['s', 'h', 'd', 'c'].forEach((su) => ranks.forEach((r) => cards.push([r, su])));
    for (let i = cards.length - 1; i > 0; i--) {
      const j = this.rand(i + 1);
      const t = cards[i]; cards[i] = cards[j]; cards[j] = t;
    }
    return cards;
  }
  suitPaths() {
    return {
      s: 'M12 2C9 6 4 9 4 13.5a4 4 0 0 0 7 2.6L10 22h4l-1-5.9a4 4 0 0 0 7-2.6C20 9 15 6 12 2z',
      h: 'M12 21C7 17 2.5 13.4 2.5 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.5 2.6C21.5 13.4 17 17 12 21z',
      d: 'M12 2l8 10-8 10-8-10z',
      c: 'M12 3a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM7 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM17 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM8 13l4-5 4 5zM11 13h2l1.5 8h-5z'
    };
  }
  pipLayout(rank, path) {
    const L = 33, M = 50, R = 67;
    const maps = {
      '2': [[M, 22], [M, 78]],
      '3': [[M, 22], [M, 50], [M, 78]],
      '4': [[L, 22], [R, 22], [L, 78], [R, 78]],
      '5': [[L, 22], [R, 22], [M, 50], [L, 78], [R, 78]],
      '6': [[L, 22], [R, 22], [L, 50], [R, 50], [L, 78], [R, 78]],
      '7': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [L, 78], [R, 78]],
      '8': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [M, 64], [L, 78], [R, 78]],
      '9': [[L, 22], [R, 22], [L, 41], [R, 41], [M, 50], [L, 59], [R, 59], [L, 78], [R, 78]],
      '10': [[L, 22], [R, 22], [M, 32], [L, 41], [R, 41], [L, 59], [R, 59], [M, 68], [L, 78], [R, 78]]
    };
    if (rank === 'A') return [{ x: '50%', y: '50%', w: '42%', rot: '0deg', path: path }];
    return (maps[rank] || []).map((p) => ({ x: p[0] + '%', y: p[1] + '%', w: '19%', rot: p[1] > 50 ? '180deg' : '0deg', path: path }));
  }
  cardView(c) {
    const path = this.suitPaths()[c[1]];
    const court = ['J', 'Q', 'K'].indexOf(c[0]) !== -1;
    return {
      back: false, face: true, hidden: false, rank: c[0], path: path,
      color: (c[1] === 'h' || c[1] === 'd') ? '#C8102E' : '#141414',
      isFace: court, isPip: !court, pips: this.pipLayout(c[0], path)
    };
  }
  backView() {
    return { back: true, face: false, hidden: true, rank: '', path: '', color: '#141414', isFace: false, isPip: false, pips: [] };
  }
  cardValue(r) {
    return r === 'A' ? 1 : (['J', 'Q', 'K', '10'].indexOf(r) !== -1 ? 10 : Number(r));
  }
  total(cards) {
    let t = 0, ace = false;
    cards.forEach((c) => { t += this.cardValue(c[0]); if (c[0] === 'A') ace = true; });
    const soft = ace && t + 10 <= 21;
    return { total: soft ? t + 10 : t, soft: soft };
  }
  isBlackjack(cards) {
    return cards.length === 2 && this.total(cards).total === 21;
  }
  // 6-deck shoe, reshuffled when about three quarters has been dealt
  startRound(st) {
    let shoe = st.shoe.slice();
    if (shoe.length < 78) shoe = this.shuffled(6);
    const p1 = shoe.pop(), d1 = shoe.pop(), p2 = shoe.pop(), d2 = shoe.pop();
    const next = {
      balance: st.balance - st.bet, bet: st.bet, lastBet: st.bet, shoe: shoe,
      hands: [{ cards: [p1, p2], bet: st.bet, done: false, split: false, splitAces: false }],
      active: 0, dealer: [d1, d2], reveal: false, insurance: 0, phase: 'play', outcome: null, notice: ''
    };
    if (d1[0] === 'A') { next.phase = 'insurance'; return next; }
    return this.afterPeek(next);
  }
  // dealer checks for blackjack when showing a 10 or an Ace
  afterPeek(st) {
    const dealerBJ = this.isBlackjack(st.dealer);
    const up = this.cardValue(st.dealer[0][0]);
    const playerBJ = this.isBlackjack(st.hands[0].cards);
    if ((up === 10 || up === 1) && dealerBJ) return this.settle(Object.assign({}, st, { reveal: true }), true);
    if (playerBJ) return this.settle(Object.assign({}, st, { reveal: true }), false);
    return Object.assign({}, st, { phase: 'play' });
  }
  nextHand(st) {
    const idx = st.hands.findIndex((h) => !h.done);
    if (idx !== -1) return Object.assign({}, st, { active: idx });
    return this.dealerPlays(st);
  }
  dealerPlays(st) {
    const shoe = st.shoe.slice();
    const dealer = st.dealer.slice();
    const live = st.hands.some((h) => this.total(h.cards).total <= 21);
    if (live) {
      while (this.total(dealer).total < 17) dealer.push(shoe.pop());
    }
    return this.settle(Object.assign({}, st, { shoe: shoe, dealer: dealer, reveal: true }), false);
  }
  settle(st, dealerBJ) {
    const d = this.total(st.dealer).total;
    const dealerBust = d > 21;
    let back = 0;
    const results = [];
    st.hands.forEach((h) => {
      const t = this.total(h.cards).total;
      const natural = !h.split && this.isBlackjack(h.cards);
      if (dealerBJ) {
        if (natural) { back += h.bet; results.push('push'); } else results.push('lose');
      } else if (natural) { back += h.bet * 2.5; results.push('blackjack'); }
      else if (t > 21) results.push('bust');
      else if (dealerBust || t > d) { back += h.bet * 2; results.push('win'); }
      else if (t === d) { back += h.bet; results.push('push'); }
      else results.push('lose');
    });
    if (st.insurance) back += dealerBJ ? st.insurance * 3 : 0;
    const staked = st.hands.reduce((a, h) => a + h.bet, 0) + st.insurance;
    const net = back - staked;
    const fmt = (n) => (n > 0 ? '+' : '−') + Math.abs(n).toLocaleString('en-GB');
    let title;
    if (results.length === 1) {
      title = { blackjack: 'Blackjack!', win: 'You win!', push: 'Push', bust: 'Bust!', lose: 'Dealer wins' }[results[0]];
    } else {
      title = net > 0 ? 'You win!' : (net < 0 ? 'Dealer wins' : 'Push');
    }
    let line = dealerBJ ? 'Dealer has blackjack.' : (dealerBust ? 'Dealer busts with ' + d + '.' : 'Dealer has ' + d + '.');
    if (results.length === 2) line = 'Hand 1: ' + results[0] + ', hand 2: ' + results[1] + '. ' + line;
    if (st.insurance) line += dealerBJ ? ' Insurance pays 2 to 1.' : ' Insurance lost.';
    return Object.assign({}, st, {
      phase: 'done', reveal: true, balance: st.balance + back,
      outcome: { title: title + (net !== 0 ? ' ' + fmt(net) : ''), line: line, net: net }
    });
  }
  insure(take) {
    const st = JSON.parse(JSON.stringify(this.state));
    if (st.phase !== 'insurance') return;
    const cost = Math.floor(st.bet / 2);
    if (take && st.balance < cost) { this.setState({ notice: 'Not enough chips for insurance' }); return; }
    if (take) { st.balance -= cost; st.insurance = cost; }
    st.notice = '';
    this.setState(this.afterPeek(st));
  }
  act(fn) {
    if (this.state.phase !== 'play') return;
    const st = JSON.parse(JSON.stringify(this.state));
    this.setState(fn(st));
  }
  renderVals() {
    const s = this.state;
    const playing = s.phase === 'play';
    const insuring = s.phase === 'insurance';
    const done = s.phase === 'done';
    const betting = s.phase === 'bet';
    const fmtN = (n) => n.toLocaleString('en-GB');
    const h = s.hands[s.active];
    const crowd = (n, split) => (i) => (i === 0 ? '0' : (split ? '-40px' : (n > 4 ? '-30px' : '8px')));
    const dealerMl = crowd(s.dealer.length, false);
    const dealer = s.dealer.map((c, i) => Object.assign(i === 1 && !s.reveal ? this.backView() : this.cardView(c), { ml: dealerMl(i) }));
    const up = s.dealer[0];
    const dealerTotal = !up ? '' : (s.reveal ? String(this.total(s.dealer).total) : (up[0] === 'A' ? '11' : String(this.cardValue(up[0]))));
    const split = s.hands.length > 1;
    const hands = s.hands.map((hd, i) => {
      const t = this.total(hd.cards);
      const ml = crowd(hd.cards.length, split);
      let label = (split ? 'Hand ' + (i + 1) + ': ' : 'You: ') + (t.soft && t.total < 21 ? 'soft ' : '') + t.total;
      if (!hd.split && this.isBlackjack(hd.cards)) label = 'Blackjack!';
      else if (t.total > 21) label = (split ? 'Hand ' + (i + 1) + ': ' : '') + 'Bust ' + t.total;
      return {
        cards: hd.cards.map((c, j) => Object.assign(this.cardView(c), { ml: ml(j) })),
        label: label, bet: hd.bet, betLabel: this.short(hd.bet), cls: this.chipFor(hd.bet),
        ring: playing && split && i === s.active ? '2px solid #FFC93C' : '0 solid transparent'
      };
    });
    const canDouble = playing && h && h.cards.length === 2 && !h.splitAces && s.balance >= h.bet;
    const canSplit = playing && s.hands.length === 1 && h.cards.length === 2 &&
      this.cardValue(h.cards[0][0]) === this.cardValue(h.cards[1][0]) && s.balance >= h.bet;
    const insuranceCost = Math.floor(s.bet / 2);
    const canChip = betting || done;
    const chipRow = this.denoms().map((v) => ({
      label: this.short(v), cls: 'chip-' + this.chipKey(v),
      aria: 'Add a ' + fmtN(v) + ' chip to your bet',
      off: !canChip || v > s.balance || (betting && s.bet + v > this.limits().max),
      opacity: canChip && v <= s.balance && !(betting && s.bet + v > this.limits().max) ? 1 : 0.35,
      add: () => this.addChip(v)
    }));
    const pile = this.stackFor(s.bet || 0);
    const stack = pile.map((d, i) => ({
      cls: 'chip-' + this.chipKey(d),
      margin: (-30 - i * 5) + 'px 0 0 -30px',
      label: i === pile.length - 1 ? this.short(s.bet) : ''
    }));
    const lastOk = s.lastBet > 0 && s.lastBet <= s.balance;
    return {
      showHelp: !!this.state.help,
      openHelp: () => this.setState({ help: true }),
      closeHelp: () => this.setState({ help: false }),
      balance: s.balance.toLocaleString('en-GB'),
      bet: s.bet,
      dealer: dealer,
      dealerTotal: dealerTotal,
      hands: hands,
      playing: playing, insuring: insuring, done: done,
      insuranceCost: insuranceCost.toLocaleString('en-GB'),
      restockText: typeof APP !== 'undefined' && APP.restockText ? APP.restockText() : 'Free chips every 5 hours',
      canDoubleNot: !canDouble, canSplitNot: !canSplit,
      dblFg: canDouble ? '#FFF4DC' : '#9C8460', dblBorder: canDouble ? '#8A6A2A' : '#5A3C16',
      splFg: canSplit ? '#FFF4DC' : '#9C8460', splBorder: canSplit ? '#8A6A2A' : '#5A3C16',
      resultTitle: s.outcome ? s.outcome.title : '',
      resultLine: s.outcome ? s.outcome.line : '',
      resultBg: s.outcome && s.outcome.net > 0 ? '#FFC93C' : '#FFF4DC',
      resultFg: '#1A1405',
      notice: s.notice,
      betting: betting,
      showChips: canChip,
      chipRow: chipRow,
      stack: stack,
      noBet: betting && !s.bet,
      betAria: s.bet ? 'Your bet: ' + fmtN(s.bet) + ' chips' : 'No bet yet',
      betPill: s.bet ? 'Bet ' + fmtN(s.bet) : 'Tap a chip below to bet',
      betPillBg: s.bet ? '#FFFFFF' : 'rgba(0,0,0,0.35)',
      betPillFg: s.bet ? '#141414' : '#FFFFFF',
      showDealerTotal: !betting,
      dealLabel: s.bet ? 'Deal · ' + fmtN(s.bet) : 'Deal',
      dealBg: s.bet ? 'linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B)' : '#5A4630',
      dealFg: s.bet ? '#2A1600' : '#D2BC92',
      againLabel: !s.lastBet ? 'Deal again' : (lastOk ? 'Same bet again · ' + fmtN(s.lastBet) : 'Not enough for ' + fmtN(s.lastBet)),
      againOff: !lastOk,
      againBg: lastOk ? 'linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B)' : '#5A4630',
      againFg: lastOk ? '#2A1600' : '#D2BC92',
      broke: (betting || done) && !s.bet && s.balance < this.limits().min,
      insureOff: insuranceCost > s.balance,
      insureLabel: insuranceCost > s.balance ? 'Can\u2019t afford' : 'Insure ' + insuranceCost.toLocaleString('en-GB'),
      insureBg: insuranceCost > s.balance ? '#5A4630' : '#FFF4DC',
      insureFg: insuranceCost > s.balance ? '#D2BC92' : '#141414',
      clearBet: () => {
        const st = this.state;
        if (st.phase !== 'bet') return;
        this.setState({ balance: st.balance + st.bet, bet: 0, notice: '' });
      },
      deal: () => {
        const st = this.state;
        if (st.phase !== 'bet') return;
        if (!st.bet) { this.setState({ notice: st.balance < this.limits().min ? 'You need at least 10 chips to play' : 'Tap a chip to place your bet first' }); return; }
        this.ask(st.bet, st.balance + st.bet, () => {
          const now = this.state;
          if (now.phase !== 'bet' || !now.bet) return;
          this.setState(this.startRound({ balance: now.balance + now.bet, bet: now.bet, shoe: now.shoe }));
        });
      },
      hit: () => this.act((st) => {
        const hd = st.hands[st.active];
        hd.cards.push(st.shoe.pop());
        if (this.total(hd.cards).total >= 21) { hd.done = true; return this.nextHand(st); }
        return st;
      }),
      stand: () => this.act((st) => { st.hands[st.active].done = true; return this.nextHand(st); }),
      double: () => { if (canDouble) this.act((st) => {
        const hd = st.hands[st.active];
        st.balance -= hd.bet; hd.bet *= 2; hd.cards.push(st.shoe.pop()); hd.done = true;
        return this.nextHand(st);
      }); },
      split: () => { if (canSplit) this.act((st) => {
        const hd = st.hands[0];
        const aces = hd.cards[0][0] === 'A';
        st.balance -= hd.bet;
        st.hands = [
          { cards: [hd.cards[0], st.shoe.pop()], bet: hd.bet, done: aces, split: true, splitAces: aces },
          { cards: [hd.cards[1], st.shoe.pop()], bet: hd.bet, done: aces, split: true, splitAces: aces }
        ];
        st.hands.forEach((x) => { if (this.total(x.cards).total === 21) x.done = true; });
        st.active = 0;
        return this.nextHand(st);
      }); },
      takeInsurance: () => this.insure(true),
      skipInsurance: () => this.insure(false),
      again: () => {
        const st = this.state;
        if (st.phase !== 'done') return;
        const v = st.lastBet || st.bet;
        if (!v || v > st.balance) { this.setState({ notice: 'Not enough chips for this bet. Tap a smaller chip.' }); return; }
        this.ask(v, st.balance, () => {
          const now = this.state;
          if (now.phase !== 'done' || v > now.balance) return;
          this.setState(this.startRound({ balance: now.balance, bet: v, shoe: now.shoe }));
        });
      }
    };
  }
}

return Component;
} };

APP.screens["Poker"] = { template: "<div style=\"position: relative; width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Poker</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <button type=\"button\" onClick=\"{{openHelp}}\" aria-label=\"How to play\" title=\"How to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 700 21px Georgia, 'Times New Roman', serif; cursor: pointer\">?</button>\n      <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n        <span aria-label=\"Your chips: {{balance}}\">{{balance}}</span>\n      </div>\n    </div>\n  </header>\n\n  <section aria-label=\"Table\" class=\"table-rail\" style=\"--rail-w: 12px; position: relative; flex: 1; min-height: 0; margin: 8px 12px 0; border-radius: 160px; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi, #B5303F) 0%, var(--felt, #8E1F2F) 45%, var(--felt-lo, #4A0A14) 100%) padding-box, linear-gradient(175deg, var(--rail-1, #7A4020) 0%, var(--rail-2, #3A1A0C) 18%, var(--rail-3, #1E0C05) 50%, var(--rail-4, #3A1A0C) 82%, var(--rail-5, #5A2E14) 100%) border-box; border: 12px solid transparent; isolation: isolate; box-shadow: inset 0 0 0 2px var(--trim, rgba(232,168,28,0.85)), 0 0 0 2px #0A0400, 0 0 18px var(--rail-glow, transparent), inset 0 14px 30px rgba(0,0,0,0.35), 0 10px 24px rgba(0,0,0,0.55)\">\n    <div class=\"tex-felt\" aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none\"></div>\n    <sc-for list=\"{{seats}}\" as=\"b\" hint-placeholder-count=\"3\">\n      <div style=\"position: absolute; top: {{b.top}}; left: {{b.left}}; transform: translateX(-50%); width: 104px; display: flex; flex-direction: column; align-items: center; gap: 4px; opacity: {{b.opacity}}\">\n        <div style=\"width: 48px; height: 48px; border-radius: 24px; background: {{b.colour}}; border: 3px solid {{b.ring}}; display: flex; align-items: center; justify-content: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 16px\">{{b.initials}}</div>\n        <div style=\"font-size: 13px; font-weight: 700\">{{b.name}}</div>\n        <div style=\"font-size: 12px; color: rgba(255,255,255,0.85)\">{{b.chips}} chips</div>\n        <sc-if value=\"{{b.hideCards}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height: 24px; padding: 0 10px; border-radius: 12px; background: rgba(0,0,0,0.4); display: flex; align-items: center; white-space: nowrap; font-size: 12px; font-weight: 700\">{{b.action}}</div></sc-if>\n        <sc-if value=\"{{b.showCards}}\" hint-placeholder-val=\"{{ false }}\"><div aria-label=\"{{b.action}}\" style=\"display: flex; gap: 3px\"><sc-for list=\"{{b.cards}}\" as=\"c\" hint-placeholder-count=\"2\"><div style=\"width: 26px; height: 36px; box-sizing: border-box; border-radius: 4px; background: #FFFFFF; border: 1px solid #D6CDBA; color: {{c.color}}; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.4)\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></div></sc-for></div></sc-if>\n      </div>\n    </sc-for>\n\n    <div aria-label=\"Dealer button\" style=\"position: absolute; top: {{dbTop}}; left: {{dbLeft}}; width: 30px; height: 30px; box-sizing: border-box; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #FFFFFF, #DADADA 70%); border: 2px solid #9A9A9A; box-shadow: 0 3px 0 #6A6A6A, 0 4px 8px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; font-family: Georgia, serif; font-weight: 700; font-size: 14px; color: #141414\">D</div>\n    <div style=\"position: absolute; left: 0; right: 0; top: 56%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px\">\n      <div style=\"height: 30px; padding: 0 14px 0 6px; border-radius: 15px; background: rgba(0,0,0,0.4); display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 15px\"><span class=\"chip chip-1k\" style=\"width: 20px; height: 20px; box-sizing: border-box; border-radius: 50%; ; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45)\"></span>Pot {{pot}}</div>\n      <div style=\"display: flex; gap: 6px\">\n        <sc-for list=\"{{board}}\" as=\"c\" hint-placeholder-count=\"5\">\n          <sc-if value=\"{{c.face}}\" hint-placeholder-val=\"{{ true }}\">\n            <div style=\"position: relative; flex-shrink: 0; width: 50px; height: 70px; box-sizing: border-box; border-radius: 6px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 1px solid #D6CDBA; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 14px\">{{c.rank}}<svg width=\"9\" height=\"9\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 19px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 14px\">{{c.rank}}<svg width=\"9\" height=\"9\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n          </sc-if>\n          <sc-if value=\"{{c.hidden}}\" hint-placeholder-val=\"{{ false }}\">\n            <div aria-label=\"Card not dealt yet\" style=\"width: 50px; height: 70px; box-sizing: border-box; border-radius: 7px; border: 3px solid #FFFFFF; background: repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), #A3172B; box-shadow: inset 0 0 0 2px #A3172B, 0 8px 16px rgba(0,0,0,0.45)\"></div>\n          </sc-if>\n        </sc-for>\n      </div>\n    </div>\n\n    <div style=\"position: absolute; left: 0; right: 0; bottom: 18px; display: flex; flex-direction: column; align-items: center; gap: 8px\">\n      <div style=\"display: flex; gap: 6px\">\n        <sc-for list=\"{{hand}}\" as=\"c\" hint-placeholder-count=\"2\">\n          <div style=\"position: relative; flex-shrink: 0; width: 60px; height: 84px; box-sizing: border-box; border-radius: 8px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 3px solid #FFC93C; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 23px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n        </sc-for>\n      </div>\n      <div style=\"display: flex; align-items: center; gap: 6px\">\n        <div style=\"height: 28px; padding: 0 12px; border-radius: 14px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; display: flex; align-items: center; font-weight: 800; font-size: 14px\">{{handLabel}}</div>\n        <sc-if value=\"{{showMyBet}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height: 28px; padding: 0 10px; border-radius: 14px; background: rgba(0,0,0,0.45); display: flex; align-items: center; font-weight: 700; font-size: 13px; white-space: nowrap\">{{myBet}}</div></sc-if>\n      </div>\n    </div>\n  </section>\n\n  <div style=\"flex-shrink: 0; padding: 10px 20px 26px; display: flex; flex-direction: column; gap: 10px\">\n    <p role=\"status\" style=\"margin: 0; min-height: 20px; text-align: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 16px; color: {{messageColour}}\">{{message}}</p>\n    <sc-if value=\"{{playing}}\" hint-placeholder-val=\"{{ true }}\">\n      <div style=\"display: flex; flex-direction: column; gap: 10px\">\n        <div style=\"display: flex; flex-direction: column; gap: 6px\">\n          <div style=\"display: flex; justify-content: space-between; font-size: 14px\">\n            <label for=\"raise\" style=\"font-weight: 600; color: #D2BC92\">Raise amount</label>\n            <span style=\"font-weight: 800\">{{raise}}</span>\n          </div>\n          <input id=\"raise\" type=\"range\" min=\"{{raiseMin}}\" max=\"{{raiseMax}}\" step=\"50\" value=\"{{raiseValue}}\" onChange=\"{{setRaise}}\" disabled=\"{{canRaiseNot}}\" style=\"width: 100%; height: 28px; margin: 0; accent-color: #FFC93C\">\n        </div>\n        <div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px\">\n          <button type=\"button\" onClick=\"{{fold}}\" disabled=\"{{myTurnNot}}\" style=\"height: 54px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 16px Inter, system-ui, sans-serif; cursor: pointer\">Fold</button>\n          <button type=\"button\" onClick=\"{{call}}\" disabled=\"{{myTurnNot}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: #FFF4DC; color: #141414; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">{{callLabel}}</button>\n          <button type=\"button\" onClick=\"{{raiseAct}}\" disabled=\"{{canRaiseNot}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 14px Inter, system-ui, sans-serif; cursor: pointer\">{{raiseLabel}}</button>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{broke}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: #2E1C0C; border: 1px solid #8A6A2A\">\n        <div style=\"flex: 1; min-width: 0; font-size: 14px; line-height: 1.35\"><strong style=\"color: #FFC93C\">You need 100 chips to play.</strong><br><span style=\"color: #E8D6B0\">{{restockText}}</span></div>\n        <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; display: flex; align-items: center; font-weight: 800; font-size: 15px\">Get chips</a>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{handOver}}\" hint-placeholder-val=\"{{ false }}\">\n      <button type=\"button\" onClick=\"{{next}}\" style=\"height: 54px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">{{nextLabel}}</button>\n    </sc-if>\n  </div>\n  <sc-if value=\"{{showHelp}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-modal=\"true\" aria-label=\"How to play Texas Hold'em\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(12,6,2,0.96); display: flex; flex-direction: column\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 20px 12px; border-bottom: 1px solid #5A3C16\">\n        <div><div style=\"font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #D2BC92\">How to play</div><h2 class=\"gold-text\" style=\"margin: 2px 0 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">Texas Hold'em</h2></div>\n        <button type=\"button\" onClick=\"{{closeHelp}}\" aria-label=\"Close how to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 18px; font-size: 15px; line-height: 1.5; color: #F2E6CC\">\n        <p style=\"margin: 0; font-size: 16px; color: #FFF4DC\">Win chips by having the best five-card hand at the end, or by betting so that everyone else folds.</p>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How a hand works</h3>\n          <ol style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>The <strong>D</strong> button marks the dealer. The next two players put in the blinds: 50 and 100 chips. These start the pot.</li>\n            <li>Everyone gets two private cards. Then there is a round of betting.</li>\n            <li><strong>The flop:</strong> three shared cards go in the middle. Another round of betting.</li>\n            <li><strong>The turn:</strong> a fourth shared card. Another round of betting.</li>\n            <li><strong>The river:</strong> the fifth shared card. The last round of betting.</li>\n            <li><strong>Showdown:</strong> players left show their cards. The best five cards from your two plus the five shared cards win the pot.</li>\n          </ol>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Your buttons</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Fold</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Give up the hand</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Check</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Pass when there is no bet</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Call</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Match the bet</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Raise or Bet</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Put in more</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>All in</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Bet every chip</span></div>\n          </div>\n          <p style=\"margin: 0\">Use the slider to choose how much to raise, then press the gold button.</p>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Hands, best first</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Royal flush: 10, J, Q, K, A of one suit</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Best</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Straight flush: 5 in a row, one suit</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Four of a kind: four cards of one rank</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Full house: three of a kind and a pair</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Flush: any 5 cards of one suit</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Straight: 5 in a row, any suits</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Three of a kind</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Two pair</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Pair: two cards of one rank</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>High card: none of the above</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Lowest</span></div>\n          </div>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Simple tips</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Pairs and high cards like Ace, King and Queen are good starting hands. Fold weak, low cards.</li>\n            <li>Your hand name under your cards shows your best hand so far.</li>\n            <li>There is no house edge here: you are playing the bots, not the casino.</li>\n            <li>You sit down with up to 20,000 chips (200 big blinds). The rest stays safe in your total and tops your stack back up between hands.</li>\n            <li>If you go all in and others keep betting, the extra goes into a side pot that only they can win. Any bet nobody can match is given back.</li>\n          </ul>\n        </section>\n      </div>\n      <div style=\"padding: 12px 20px 26px; border-top: 1px solid #5A3C16\"><button type=\"button\" onClick=\"{{closeHelp}}\" style=\"width: 100%; height: 52px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Got it, let's play</button></div>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const players = [
      { name: 'You', initials: 'You', colour: '#C79A3A', chips: 12450, bot: false },
      { name: 'Rosa (bot)', initials: 'R', colour: '#2F6FDB', chips: 8200, bot: true },
      { name: 'Max (bot)', initials: 'M', colour: '#1F9E6E', chips: 5640, bot: true },
      { name: 'Kai (bot)', initials: 'K', colour: '#7A1FD1', chips: 14900, bot: true }
    ];
    this.state = this.sitDown({ players: players, dealerPos: 3, reserve: 0 });
  }
  buyIn() {
    return 20000;
  }
  // take your seat for the next hand: up to the buy-in goes on the table, the rest stays in reserve
  sitDown(prev) {
    const players = prev.players.map((p) => Object.assign({}, p));
    const total = players[0].chips + (prev.reserve || 0);
    players[0].chips = Math.min(total, this.buyIn());
    const reserve = total - players[0].chips;
    if (players[0].chips < 100) return this.idle(players, prev.dealerPos === undefined ? 3 : prev.dealerPos, reserve);
    const hand = this.newHand({ players: players, dealerPos: prev.dealerPos });
    return Object.assign(hand, { reserve: reserve, raise: this.minRaiseTo(hand), broke: false });
  }
  idle(players, dealerPos, reserve) {
    return {
      players: players.map((p) => Object.assign({}, p, { cards: [], folded: false, allIn: false, streetBet: 0, action: p.bot ? 'Waiting' : '', show: false, won: false })),
      deck: [], board: [], pot: 0, street: 'preflop', currentBet: 0, minRaise: 100, queue: [], dealerPos: dealerPos,
      over: true, broke: true, turn: null, message: 'You need at least 100 chips to play a hand', raisedBy: {}, handIn: 0, contrib: [0, 0, 0, 0], reserve: reserve, raise: 0
    };
  }
  ask(amount, have, go) {
    if (typeof APP !== 'undefined' && APP.confirmBet) APP.confirmBet(amount, have, go); else go();
  }
  rand(n) {
    const c = typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues ? window.crypto : null;
    if (!c) return Math.floor(Math.random() * n);
    const buf = new Uint32Array(1);
    const limit = Math.floor(4294967296 / n) * n;
    let x;
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }
  shuffled(decks) {
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const cards = [];
    for (let d = 0; d < decks; d++) ['s', 'h', 'd', 'c'].forEach((su) => ranks.forEach((r) => cards.push([r, su])));
    for (let i = cards.length - 1; i > 0; i--) {
      const j = this.rand(i + 1);
      const t = cards[i]; cards[i] = cards[j]; cards[j] = t;
    }
    return cards;
  }
  suitPaths() {
    return {
      s: 'M12 2C9 6 4 9 4 13.5a4 4 0 0 0 7 2.6L10 22h4l-1-5.9a4 4 0 0 0 7-2.6C20 9 15 6 12 2z',
      h: 'M12 21C7 17 2.5 13.4 2.5 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.5 2.6C21.5 13.4 17 17 12 21z',
      d: 'M12 2l8 10-8 10-8-10z',
      c: 'M12 3a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM7 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM17 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM8 13l4-5 4 5zM11 13h2l1.5 8h-5z'
    };
  }
  pipLayout(rank, path) {
    const L = 33, M = 50, R = 67;
    const maps = {
      '2': [[M, 22], [M, 78]],
      '3': [[M, 22], [M, 50], [M, 78]],
      '4': [[L, 22], [R, 22], [L, 78], [R, 78]],
      '5': [[L, 22], [R, 22], [M, 50], [L, 78], [R, 78]],
      '6': [[L, 22], [R, 22], [L, 50], [R, 50], [L, 78], [R, 78]],
      '7': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [L, 78], [R, 78]],
      '8': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [M, 64], [L, 78], [R, 78]],
      '9': [[L, 22], [R, 22], [L, 41], [R, 41], [M, 50], [L, 59], [R, 59], [L, 78], [R, 78]],
      '10': [[L, 22], [R, 22], [M, 32], [L, 41], [R, 41], [L, 59], [R, 59], [M, 68], [L, 78], [R, 78]]
    };
    if (rank === 'A') return [{ x: '50%', y: '50%', w: '42%', rot: '0deg', path: path }];
    return (maps[rank] || []).map((p) => ({ x: p[0] + '%', y: p[1] + '%', w: '19%', rot: p[1] > 50 ? '180deg' : '0deg', path: path }));
  }
  cardView(c) {
    const path = this.suitPaths()[c[1]];
    const court = ['J', 'Q', 'K'].indexOf(c[0]) !== -1;
    return {
      back: false, face: true, hidden: false, rank: c[0], path: path,
      color: (c[1] === 'h' || c[1] === 'd') ? '#C8102E' : '#141414',
      isFace: court, isPip: !court, pips: this.pipLayout(c[0], path)
    };
  }
  backView() {
    return { back: true, face: false, hidden: true, rank: '', path: '', color: '#141414', isFace: false, isPip: false, pips: [] };
  }
  // clockwise from the bottom: You, Max (left), Rosa (top), Kai (right)
  seatOrder() { return [0, 2, 1, 3]; }
  nextSeat(idx, steps) {
    const order = this.seatOrder();
    return order[(order.indexOf(idx) + (steps || 1)) % 4];
  }
  rankValue(r) { return { A: 14, K: 13, Q: 12, J: 11 }[r] || Number(r); }
  rankName(v, plural) {
    const n = { 14: 'Ace', 13: 'King', 12: 'Queen', 11: 'Jack', 10: '10', 9: '9', 8: '8', 7: '7', 6: '6', 5: '5', 4: '4', 3: '3', 2: '2' }[v];
    if (!plural) return n;
    return v === 6 ? '6s' : n + 's';
  }
  eval5(cards) {
    const v = cards.map((c) => this.rankValue(c[0])).sort((a, b) => b - a);
    const flush = cards.every((c) => c[1] === cards[0][1]);
    const uniq = v.filter((x, i) => v.indexOf(x) === i);
    let straightHigh = 0;
    if (uniq.length === 5 && v[0] - v[4] === 4) straightHigh = v[0];
    if (uniq.length === 5 && v[0] === 14 && v[1] === 5 && v[4] === 2) straightHigh = 5;
    const counts = {};
    v.forEach((x) => { counts[x] = (counts[x] || 0) + 1; });
    const groups = Object.keys(counts).map(Number).sort((a, b) => counts[b] - counts[a] || b - a);
    const g = groups.map((x) => counts[x]);
    if (straightHigh && flush) return { score: [8, straightHigh], name: straightHigh === 14 ? 'Royal flush' : 'Straight flush' };
    if (g[0] === 4) return { score: [7, groups[0], groups[1]], name: 'Four ' + this.rankName(groups[0], true) };
    if (g[0] === 3 && g[1] === 2) return { score: [6, groups[0], groups[1]], name: 'Full house' };
    if (flush) return { score: [5].concat(v), name: 'Flush' };
    if (straightHigh) return { score: [4, straightHigh], name: 'Straight' };
    if (g[0] === 3) return { score: [3].concat(groups), name: 'Three ' + this.rankName(groups[0], true) };
    if (g[0] === 2 && g[1] === 2) return { score: [2].concat(groups), name: 'Two pair' };
    if (g[0] === 2) return { score: [1].concat(groups), name: 'Pair of ' + this.rankName(groups[0], true) };
    return { score: [0].concat(v), name: this.rankName(v[0]) + ' high' };
  }
  better(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const x = a[i] || 0, y = b[i] || 0;
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }
  best(cards) {
    if (cards.length < 5) return null;
    let top = null;
    for (let a = 0; a < cards.length; a++) for (let b = a + 1; b < cards.length; b++) {
      const five = cards.filter((x, i) => i !== a && i !== b);
      if (five.length !== 5) continue;
      const e = this.eval5(five);
      if (!top || this.better(e.score, top.score) > 0) top = e;
    }
    if (cards.length === 5) top = this.eval5(cards);
    if (cards.length === 6) {
      cards.forEach((x, i) => { const e = this.eval5(cards.filter((y, j) => j !== i)); if (!top || this.better(e.score, top.score) > 0) top = e; });
    }
    return top;
  }
  newHand(prev) {
    const players = prev.players.map((p) => Object.assign({}, p, {
      chips: p.bot && p.chips < 100 ? 10000 : p.chips,
      cards: [], folded: false, allIn: false, streetBet: 0, action: '', show: false, won: false
    }));
    const dealer = this.nextSeat(prev.dealerPos === undefined ? 3 : prev.dealerPos);
    const deck = this.shuffled(1);
    const order = this.seatOrder();
    const start = order.indexOf(this.nextSeat(dealer));
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) players[order[(start + k) % 4]].cards.push(deck.pop());
    const st = { handIn: 0, contrib: [0, 0, 0, 0], players: players, deck: deck, board: [], pot: 0, street: 'preflop', currentBet: 0, minRaise: 100, queue: [], dealerPos: dealer, over: false, message: '', raisedBy: {} };
    const sb = this.nextSeat(dealer), bb = this.nextSeat(dealer, 2);
    this.putIn(st, sb, 50); st.players[sb].action = 'Small blind 50';
    this.putIn(st, bb, 100); st.players[bb].action = 'Big blind 100';
    st.currentBet = 100;
    st.queue = this.queueFrom(st, this.nextSeat(bb), -1);
    return this.run(st);
  }
  putIn(st, idx, amount) {
    const p = st.players[idx];
    const x = Math.min(amount, p.chips);
    p.chips -= x; p.streetBet += x; st.pot += x;
    if (idx === 0) st.handIn = (st.handIn || 0) + x;
    if (!st.contrib) st.contrib = [0, 0, 0, 0];
    st.contrib[idx] += x;
    if (p.chips === 0) p.allIn = true;
    return x;
  }
  queueFrom(st, firstIdx, except) {
    const q = [];
    let idx = firstIdx;
    for (let k = 0; k < 4; k++) {
      const p = st.players[idx];
      if (idx !== except && !p.folded && !p.allIn) q.push(idx);
      idx = this.nextSeat(idx);
    }
    return q;
  }
  live(st) { return st.players.map((p, i) => i).filter((i) => !st.players[i].folded); }
  apply(st, idx, kind, raiseTo) {
    const p = st.players[idx];
    const fmt = (n) => n.toLocaleString('en-GB');
    if (kind === 'fold') { p.folded = true; p.action = 'Folded'; return; }
    if (kind === 'call') {
      const owe = st.currentBet - p.streetBet;
      if (owe <= 0) { p.action = 'Checked'; return; }
      const paid = this.putIn(st, idx, owe);
      p.action = p.allIn ? 'All in ' + fmt(paid) : 'Called ' + fmt(paid);
      return;
    }
    const target = Math.min(raiseTo, p.streetBet + p.chips);
    const before = st.currentBet;
    this.putIn(st, idx, target - p.streetBet);
    if (p.streetBet > before) {
      st.minRaise = Math.max(100, p.streetBet - before);
      st.currentBet = p.streetBet;
      st.queue = this.queueFrom(st, this.nextSeat(idx), idx);
      st.raisedBy[idx] = true;
    }
    p.action = (p.allIn ? 'All in ' : (before === 0 ? 'Bet ' : 'Raised to ')) + fmt(p.streetBet);
  }
  strength(st, idx) {
    const p = st.players[idx];
    const a = this.rankValue(p.cards[0][0]), b = this.rankValue(p.cards[1][0]);
    let s;
    if (st.board.length === 0) {
      if (a === b) s = 0.5 + a / 28;
      else s = Math.max(a, b) / 14 * 0.45 + Math.min(a, b) / 14 * 0.15 + (p.cards[0][1] === p.cards[1][1] ? 0.06 : 0) + (Math.abs(a - b) <= 2 ? 0.05 : 0);
    } else {
      const mine = this.best(p.cards.concat(st.board));
      const boardOnly = st.board.length >= 5 ? this.best(st.board) : null;
      s = [0.18, 0.45, 0.66, 0.76, 0.82, 0.87, 0.93, 0.97, 1][mine.score[0]];
      if (boardOnly && boardOnly.score[0] === mine.score[0]) s -= 0.25;
      if (mine.score[0] === 1 && mine.score[1] < 9) s -= 0.08;
    }
    return s + (this.rand(31) - 15) / 100;
  }
  botAct(st, idx) {
    const p = st.players[idx];
    const owe = st.currentBet - p.streetBet;
    const s = this.strength(st, idx);
    const potBet = Math.max(100, Math.round(st.pot / 2 / 50) * 50);
    const canRaise = !st.raisedBy[idx] && p.chips > owe;
    if (owe === 0) {
      if (canRaise && (s > 0.72 || (s > 0.55 && this.rand(4) === 0) || this.rand(20) === 0)) return this.apply(st, idx, 'raise', st.currentBet + potBet);
      return this.apply(st, idx, 'call');
    }
    const odds = owe / (st.pot + owe);
    const cheap = st.street === 'preflop' && owe <= 100;
    if (s < odds + 0.12 && !(cheap && s > 0.3) && this.rand(12) !== 0) return this.apply(st, idx, 'fold');
    if (canRaise && s > 0.8 && this.rand(2) === 0) return this.apply(st, idx, 'raise', st.currentBet + Math.max(st.minRaise, potBet));
    return this.apply(st, idx, 'call');
  }
  run(st) {
    for (let guard = 0; guard < 60; guard++) {
      const live = this.live(st);
      if (live.length === 1) return this.award(st, live, 'fold');
      while (st.queue.length && (st.players[st.queue[0]].folded || st.players[st.queue[0]].allIn)) st.queue.shift();
      if (!st.queue.length) {
        if (st.street === 'river') return this.award(st, live, 'showdown');
        this.nextStreet(st);
        continue;
      }
      const idx = st.queue[0];
      if (!st.players[idx].bot) { st.turn = idx; return st; }
      st.queue.shift();
      this.botAct(st, idx);
    }
    return st;
  }
  nextStreet(st) {
    st.players.forEach((p) => { p.streetBet = 0; if (!p.folded && !p.allIn) p.action = ''; });
    st.currentBet = 0; st.minRaise = 100; st.raisedBy = {};
    if (st.street === 'preflop') { st.board.push(st.deck.pop(), st.deck.pop(), st.deck.pop()); st.street = 'flop'; }
    else if (st.street === 'flop') { st.board.push(st.deck.pop()); st.street = 'turn'; }
    else if (st.street === 'turn') { st.board.push(st.deck.pop()); st.street = 'river'; }
    const q = this.queueFrom(st, this.nextSeat(st.dealerPos), -1);
    st.queue = q.length > 1 ? q : [];
  }
  // pays the pot out level by level, so an all-in player can only win what they matched (side pots),
  // and chips nobody could match go back to whoever bet them
  award(st, live, how) {
    const fmt = (n) => n.toLocaleString('en-GB');
    const contrib = st.contrib || st.players.map(() => 0);
    const paid = st.players.map(() => 0);
    let mainWinners = live;
    let label = '';
    if (how === 'fold') {
      paid[live[0]] = st.pot;
    } else {
      while (st.board.length < 5) st.board.push(st.deck.pop());
      const evals = {};
      live.forEach((i) => { evals[i] = this.best(st.players[i].cards.concat(st.board)); });
      live.forEach((i) => { st.players[i].show = true; st.players[i].action = evals[i].name; });
      const bestOf = (group) => {
        let top = null;
        group.forEach((i) => { if (!top || this.better(evals[i].score, top.score) > 0) top = evals[i]; });
        return { top: top, winners: group.filter((i) => this.better(evals[i].score, top.score) === 0) };
      };
      const levels = Array.from(new Set(contrib.filter((c) => c > 0))).sort((a, b) => a - b);
      let prev = 0, first = true, handed = 0;
      levels.forEach((level) => {
        let amount = 0;
        contrib.forEach((c) => { amount += Math.min(c, level) - Math.min(c, prev); });
        prev = level;
        if (amount <= 0) return;
        let eligible = live.filter((i) => contrib[i] >= level);
        if (!eligible.length) eligible = live;
        const r = bestOf(eligible);
        if (first) { mainWinners = r.winners; label = r.top.name; first = false; }
        const share = Math.floor(amount / r.winners.length);
        r.winners.forEach((i, k) => { paid[i] += share + (k === 0 ? amount - share * r.winners.length : 0); });
        handed += amount;
      });
      if (handed < st.pot) paid[mainWinners[0]] += st.pot - handed;
    }
    paid.forEach((x, i) => { st.players[i].chips += x; });
    mainWinners.forEach((i) => { st.players[i].won = true; });
    const names = mainWinners.map((i) => (i === 0 ? 'You' : st.players[i].name.replace(' (bot)', '')));
    const youWon = mainWinners.indexOf(0) !== -1;
    const hand = /^(Pair|Two|Three|Four)/.test(label) ? label.charAt(0).toLowerCase() + label.slice(1) : 'a ' + label.toLowerCase();
    if (how === 'fold') st.message = (youWon ? 'Everyone folded. You win ' : names[0] + ' wins ') + fmt(st.pot) + (youWon ? '' : ' (everyone else folded)');
    else if (mainWinners.length > 1) st.message = 'Split pot: ' + names.join(' and ') + ' share it with ' + hand;
    else if (youWon) st.message = 'You win ' + fmt(paid[0]) + ' with ' + hand;
    else st.message = names[0] + ' wins ' + fmt(paid[mainWinners[0]]) + ' with ' + hand + (paid[0] > 0 ? '. You get ' + fmt(paid[0]) + ' back' : '');
    st.over = true; st.turn = null; st.queue = [];
    return st;
  }
  playerMove(kind, raiseTo) {
    const st = JSON.parse(JSON.stringify(this.state));
    if (st.over || st.turn !== 0 || st.players[0].folded) return;
    if (kind === 'raise') {
      const me = st.players[0];
      if (st.raisedBy[0] || me.chips <= st.currentBet - me.streetBet) kind = 'call';
      else raiseTo = Math.max(this.minRaiseTo(st), Math.min(Math.round(Number(raiseTo) || 0), me.streetBet + me.chips));
    }
    st.queue.shift();
    this.apply(st, 0, kind, raiseTo);
    const next = this.run(st);
    this.setState(Object.assign(next, { raise: this.minRaiseTo(next) }));
  }
  minRaiseTo(st) {
    const me = st.players[0];
    return Math.min(st.currentBet + st.minRaise, me.streetBet + me.chips);
  }
  renderVals() {
    const s = this.state;
    const me = s.players[0];
    const fmt = (n) => n.toLocaleString('en-GB');
    const pos = { 1: { top: '14px', left: '50%' }, 2: { top: '118px', left: '62px' }, 3: { top: '118px', left: 'calc(100% - 62px)' } };
    const dbPos = { 0: { top: 'calc(100% - 160px)', left: 'calc(50% + 72px)' }, 1: { top: '96px', left: 'calc(50% + 46px)' }, 2: { top: '122px', left: '98px' }, 3: { top: '122px', left: 'calc(100% - 128px)' } };
    const seats = [1, 2, 3].map((i) => {
      const p = s.players[i];
      return {
        name: p.name, initials: p.initials, colour: p.colour, chips: fmt(p.chips),
        action: p.action || (s.over ? '' : 'Waiting'),
        top: pos[i].top, left: pos[i].left,
        opacity: p.folded ? 0.5 : 1,
        ring: p.won ? '#FFC93C' : '#FFF4DC',
        showCards: !!p.show, hideCards: !p.show,
        cards: p.cards.map((c) => this.cardView(c))
      };
    });
    const board = [];
    for (let k = 0; k < 5; k++) board.push(s.board[k] ? this.cardView(s.board[k]) : this.backView());
    const dealt = me.cards.length === 2;
    const mine = dealt && s.board.length ? this.best(me.cards.concat(s.board)) : null;
    const a = dealt ? this.rankValue(me.cards[0][0]) : 0, b = dealt ? this.rankValue(me.cards[1][0]) : 0;
    let handLabel = !dealt ? 'Sitting out' : (mine ? mine.name : (a === b ? 'Pocket ' + this.rankName(a, true) : this.rankName(Math.max(a, b)) + ' and ' + this.rankName(Math.min(a, b)) + (me.cards[0][1] === me.cards[1][1] ? ', suited' : '')));
    if (me.folded) handLabel = 'You folded';
    const myTurn = !s.over && s.turn === 0 && !me.folded;
    const owe = Math.max(0, s.currentBet - me.streetBet);
    const callAmt = Math.min(owe, me.chips);
    const raiseMin = this.minRaiseTo(s);
    const raiseMax = me.streetBet + me.chips;
    const canRaise = myTurn && me.chips > owe && raiseMax > s.currentBet;
    const raiseTo = Math.max(raiseMin, Math.min(s.raise || raiseMin, raiseMax));
    const db = dbPos[s.dealerPos];
    return {
      showHelp: !!this.state.help,
      openHelp: () => this.setState({ help: true }),
      closeHelp: () => this.setState({ help: false }),
      balance: fmt(me.chips + (s.reserve || 0)),
      showMyBet: dealt,
      myBet: 'Stack ' + fmt(me.chips) + ((s.handIn || 0) > 0 && !s.over ? ' · in pot ' + fmt(s.handIn) : ''),
      broke: !!s.broke,
      nextLabel: s.broke ? 'Try again' : 'Deal next hand',
      restockText: typeof APP !== 'undefined' && APP.restockText ? APP.restockText() : 'Free chips every 5 hours',
      seats: seats,
      dbTop: db.top, dbLeft: db.left,
      pot: fmt(s.pot),
      board: board,
      hand: me.cards.map((c) => this.cardView(c)),
      handLabel: handLabel,
      message: s.over ? s.message : (myTurn ? (owe > 0 ? 'Your turn: ' + fmt(owe) + ' to call' : 'Your turn') : ''),
      messageColour: s.over && me.won ? '#FFC93C' : '#FFF4DC',
      playing: !s.over, handOver: s.over,
      myTurnNot: !myTurn,
      callLabel: owe === 0 ? 'Check' : (callAmt >= me.chips ? 'All in ' + fmt(callAmt) : 'Call ' + fmt(callAmt)),
      raiseLabel: raiseTo >= raiseMax ? 'All in' : (s.currentBet === 0 ? 'Bet ' + fmt(raiseTo) : 'Raise to ' + fmt(raiseTo)),
      raise: fmt(raiseTo), raiseValue: raiseTo, raiseMin: raiseMin, raiseMax: raiseMax,
      canRaiseNot: !canRaise,
      setRaise: (e) => {
        let v = Math.round(Number(e.target.value));
        if (!isFinite(v)) return;
        if (v > raiseMax - 50) v = raiseMax;
        this.setState({ raise: Math.max(raiseMin, Math.min(raiseMax, v)) });
      },
      fold: () => this.playerMove('fold'),
      call: () => { if (myTurn) this.ask(callAmt, me.chips, () => this.playerMove('call')); },
      raiseAct: () => { if (canRaise) this.ask(raiseTo - me.streetBet, me.chips, () => this.playerMove('raise', raiseTo)); },
      next: () => {
        if (!this.state.over) return;
        const st = JSON.parse(JSON.stringify(this.state));
        this.setState(this.sitDown(st));
      }
    };
  }
}

return Component;
} };

APP.screens["Roulette"] = { template: "<div style=\"position: relative; width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; box-sizing: border-box; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Roulette</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <button type=\"button\" onClick=\"{{openHelp}}\" aria-label=\"How to play\" title=\"How to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 700 21px Georgia, 'Times New Roman', serif; cursor: pointer\">?</button>\n      <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; box-sizing: border-box; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\" stroke=\"#8A5A00\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#5A3400\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#5A3400\"></circle></svg>\n        <span>{{balance}}</span>\n      </div>\n    </div>\n  </header>\n\n  <div style=\"display: flex; gap: 14px; align-items: center; padding: 6px 20px 10px; flex-shrink: 0\">\n    <div style=\"position: relative; width: 172px; height: 172px; flex-shrink: 0\">\n      <div style=\"position: absolute; inset: 0; transform: {{wheelRot}}; transition: {{wheelMove}}\">\n        <img src=\"assets/wheel.png\" alt=\"{{wheelAlt}}\" style=\"width: 172px; height: 172px; display: block; filter: drop-shadow(0 10px 16px rgba(0,0,0,0.65))\">\n      </div>\n      <div aria-hidden=\"true\" style=\"position: absolute; inset: 0; transform: {{ballRot}}; transition: {{ballMove}}\">\n        <img src=\"assets/ball.png\" alt=\"\" style=\"position: absolute; left: 50%; top: 31px; width: 13px; height: 13px; margin-left: -6.5px\">\n      </div>\n    </div>\n    <div style=\"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px\">\n      <div role=\"status\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 18px; line-height: 1.25; color: {{statusColour}}\">{{status}}</div>\n      <div style=\"padding: 8px; border-radius: 10px; background: #050302; border: 2px solid #5A3C16\">\n        <div style=\"font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #C9A868; margin-bottom: 6px\">LAST NUMBERS</div>\n        <div style=\"display: flex; gap: 3px; align-items: flex-end\">\n          <sc-for list=\"{{history}}\" as=\"h\" hint-placeholder-count=\"5\">\n            <span style=\"width: {{h.size}}; height: {{h.size}}; border-radius: 4px; background: {{h.bg}}; border: 1px solid rgba(255,255,255,0.35); display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-size: {{h.font}}; font-weight: 700; color: #FFFFFF; flex-shrink: 0\">{{h.n}}</span>\n          </sc-for>\n        </div>\n      </div>\n      <div style=\"font-size: 11px; line-height: 1.35; color: #C9A868\">Limits: 10 to 10,000 on a number \u00b7 up to 100,000 on outside bets</div>\n    </div>\n  </div>\n\n  <div class=\"table-rail\" style=\"--rail-w: 3px; position: relative; isolation: isolate; flex: 1; min-height: 0; margin: 0 16px; padding: 8px; border-radius: 14px; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi, #1F8F5E) 0%, var(--felt, #0F6B47) 45%, var(--felt-lo, #07402A) 100%); border: 3px solid var(--rail-2, #C79A3A); box-shadow: 0 0 0 2px #1A0C02, 0 8px 18px rgba(0,0,0,0.55), 0 0 18px var(--rail-glow, transparent); display: flex\">\n    <div role=\"group\" aria-label=\"Betting layout\" style=\"flex: 1; display: grid; grid-template-columns: 30px 30px repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(14, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.82); border: 1px solid rgba(255,255,255,0.82)\">\n      <div style=\"grid-column: 1 / 3; grid-row: 1; background: var(--felt, #0E6A44)\"></div>\n      <div style=\"grid-column: 1 / 3; grid-row: 14; background: var(--felt, #0E6A44)\"></div>\n      <sc-for list=\"{{cells}}\" as=\"c\" hint-placeholder-count=\"49\">\n        <button type=\"button\" onClick=\"{{c.pick}}\" disabled=\"{{busy}}\" aria-label=\"{{c.aria}}\" style=\"grid-column: {{c.col}}; grid-row: {{c.row}}; position: relative; min-width: 0; min-height: 0; border: 0; padding: 0; background: {{c.bg}}; color: #FFFFFF; cursor: pointer; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: {{c.size}}; box-shadow: inset 0 0 6px rgba(0,0,0,0.35)\">\n          <sc-if value=\"{{c.isText}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"writing-mode: {{c.mode}}; transform: {{c.turn}}; letter-spacing: 0.5px; white-space: nowrap\">{{c.label}}</span></sc-if>\n          <sc-if value=\"{{c.isDiamond}}\" hint-placeholder-val=\"{{ false }}\"><svg width=\"16\" height=\"30\" viewBox=\"0 0 16 30\" aria-hidden=\"true\"><polygon points=\"8,1 15,15 8,29 1,15\" fill=\"{{c.diamond}}\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"></polygon></svg></sc-if>\n          <sc-if value=\"{{c.has}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"chip {{c.chipCls}}\" style=\"position: absolute; right: 2px; top: 50%; margin-top: -13px; width: 26px; height: 26px; box-sizing: border-box; border-radius: 50%; border: 1px solid rgba(0,0,0,0.55); box-shadow: 0 2px 0 rgba(0,0,0,0.5); z-index: 2; display: flex; align-items: center; justify-content: center; font: 800 8px Inter, system-ui, sans-serif; letter-spacing: -0.2px; writing-mode: horizontal-tb; transform: none\">{{c.amount}}</span></sc-if>\n        </button>\n      </sc-for>\n    </div>\n    <div class=\"tex-felt\" aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: 1; border-radius: inherit; pointer-events: none\"></div>\n  </div>\n\n  <div style=\"flex-shrink: 0; padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 10px\">\n    <sc-if value=\"{{broke}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: #2E1C0C; border: 1px solid #8A6A2A\">\n        <div style=\"flex: 1; min-width: 0; font-size: 14px; line-height: 1.35\"><strong style=\"color: #FFC93C\">You're out of chips.</strong><br><span style=\"color: #E8D6B0\">{{restockText}}</span></div>\n        <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; display: flex; align-items: center; font-weight: 800; font-size: 15px\">Get chips</a>\n      </div>\n    </sc-if>\n    <div role=\"radiogroup\" aria-label=\"Chip value to bet\" style=\"display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); justify-items: center\">\n      <sc-for list=\"{{chipRow}}\" as=\"b\" hint-placeholder-count=\"6\">\n        <button type=\"button\" role=\"radio\" aria-checked=\"{{b.on}}\" aria-label=\"{{b.aria}}\" class=\"chip {{b.cls}}\" onClick=\"{{b.pick}}\" disabled=\"{{b.off}}\" style=\"opacity: {{b.opacity}}; width: 46px; height: 46px; padding: 0; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.45); box-shadow: 0 3px 0 rgba(0,0,0,0.5); outline: {{b.ring}}; outline-offset: 3px; transform: {{b.lift}}; font: 800 12px Inter, system-ui, sans-serif; text-shadow: 0 1px 1px rgba(0,0,0,0.3); cursor: pointer\">{{b.label}}</button>\n      </sc-for>\n    </div>\n    <div style=\"display: flex; gap: 10px; align-items: center\">\n      <div style=\"flex: 1; min-width: 0; font-size: 13px; color: #D2BC92; line-height: 1.35\">Tap the table to bet {{chipText}}<br><span style=\"color: #FFF4DC; font-weight: 700\">On the table: {{staked}}</span></div>\n      <sc-if value=\"{{canRebet}}\" hint-placeholder-val=\"{{ false }}\">\n        <button type=\"button\" onClick=\"{{rebet}}\" disabled=\"{{rebetOff}}\" style=\"height: 52px; padding: 0 14px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; opacity: {{rebetOpacity}}; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Rebet</button>\n      </sc-if>\n      <sc-if value=\"{{canClear}}\" hint-placeholder-val=\"{{ true }}\">\n        <button type=\"button\" onClick=\"{{clear}}\" disabled=\"{{busy}}\" style=\"height: 52px; padding: 0 14px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 15px Inter, system-ui, sans-serif; cursor: pointer\">Clear</button>\n      </sc-if>\n      <button type=\"button\" onClick=\"{{spin}}\" disabled=\"{{busy}}\" style=\"height: 52px; padding: 0 26px; border: 0; border-radius: 16px; background: {{spinBg}}; color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 16px Inter, system-ui, sans-serif; cursor: pointer\">Spin</button>\n    </div>\n  </div>\n  <sc-if value=\"{{showHelp}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-modal=\"true\" aria-label=\"How to play Roulette\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(12,6,2,0.96); display: flex; flex-direction: column\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 20px 12px; border-bottom: 1px solid #5A3C16\">\n        <div><div style=\"font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #D2BC92\">How to play</div><h2 class=\"gold-text\" style=\"margin: 2px 0 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">Roulette</h2></div>\n        <button type=\"button\" onClick=\"{{closeHelp}}\" aria-label=\"Close how to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 18px; font-size: 15px; line-height: 1.5; color: #F2E6CC\">\n        <p style=\"margin: 0; font-size: 16px; color: #FFF4DC\">Guess where the ball will land. The wheel has 37 numbered pockets: 0 is green, and 1 to 36 are red or black.</p>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How to play</h3>\n          <ol style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Pick a chip value at the bottom (10 up to 5K), then tap any space on the table to put that chip there. Tap again to add more.</li>\n            <li>Table limits: up to 10,000 on a single number, and up to 100,000 on each outside bet (red or black, odd or even, 1 to 18, 19 to 36, dozens and columns).</li>\n            <li>Chips leave your total as soon as you place them. <strong>Clear</strong> gives them all back before the spin.</li>\n            <li>You can bet on as many spaces as you like. <strong>Clear</strong> takes your bets back.</li>\n            <li>Press <strong>Spin</strong>. Bets lock while the wheel turns.</li>\n            <li>When the ball stops, winning bets are paid back with their winnings and the rest are lost. The number shows on the Last Numbers board.</li>\n            <li><strong>Rebet</strong> puts your last bets back on the table in one tap.</li>\n          </ol>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Bets and what they pay</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>One number</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">35 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>A column: the \"2 to 1\" boxes</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">2 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>A dozen: 1st 12, 2nd 12 or 3rd 12</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">2 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Red or black (the diamonds)</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Odd or even</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>1 to 18 or 19 to 36</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n          </div>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Good to know</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>If the ball lands on 0, every bet except a bet on 0 loses.</li>\n            <li>Each number has a 1 in 37 chance on every spin. Past results do not change the next one.</li>\n            <li>The house edge is 2.7% on every bet.</li>\n          </ul>\n        </section>\n      </div>\n      <div style=\"padding: 12px 20px 26px; border-top: 1px solid #5A3C16\"><button type=\"button\" onClick=\"{{closeHelp}}\" style=\"width: 100%; height: 52px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Got it, let's play</button></div>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.timers = [];
    this.state = { balance: 12250, chip: 100, bets: { '17': 100, black: 100 }, lastBets: null, pending: 0, spins: 0, history: [32, 0, 5, 22, 11], status: 'Place your bets', win: false, spinning: false, ballDeg: this.angleOf(32), wheelDeg: 0 };
  }
  componentWillUnmount() {
    this.timers.forEach((t) => clearTimeout(t));
  }
  rand(n) {
    const c = typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues ? window.crypto : null;
    if (!c) return Math.floor(Math.random() * n);
    const buf = new Uint32Array(1);
    const limit = Math.floor(4294967296 / n) * n;
    let x;
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }
  wheelOrder() {
    return [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  }
  angleOf(n) {
    return this.wheelOrder().indexOf(n) * 360 / 37;
  }
  isRed(n) {
    return [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36].indexOf(n) !== -1;
  }
  colour(n) {
    return n === 0 ? '#0C7A40' : (this.isRed(n) ? '#A8121C' : '#151515');
  }
  denoms() {
    return [10, 50, 100, 500, 1000, 5000];
  }
  chipKey(v) {
    return v >= 1000 ? (v / 1000) + 'k' : String(v);
  }
  chipFor(amount) {
    let k = 10;
    this.denoms().forEach((d) => { if (amount >= d) k = d; });
    return 'chip-' + this.chipKey(k);
  }
  short(n) {
    if (n >= 1000000) return Number((n / 1000000).toFixed(1)) + 'M';
    if (n >= 1000) return Number((n / 1000).toFixed(1)) + 'K';
    return String(n);
  }
  maxFor(key) {
    return isNaN(Number(key)) ? 100000 : 10000;
  }
  ask(amount, have, go) {
    if (typeof APP !== 'undefined' && APP.confirmBet) APP.confirmBet(amount, have, go); else go();
  }
  staked(bets) {
    return Object.keys(bets).reduce((t, k) => t + bets[k], 0);
  }
  // a placed chip leaves your total straight away, like pushing it onto a real table
  add(key) {
    const st = this.state;
    if (st.spinning) return;
    const v = st.chip || 100;
    if (v > st.balance) { this.setState({ status: 'Not enough chips for a ' + v.toLocaleString('en-GB') + ' chip', win: false }); return; }
    const max = this.maxFor(key);
    if ((st.bets[key] || 0) + v > max) {
      this.setState({ status: 'Table limit: ' + max.toLocaleString('en-GB') + (max === 10000 ? ' on one number' : ' on that bet'), win: false });
      return;
    }
    const bets = Object.assign({}, st.bets);
    bets[key] = (bets[key] || 0) + v;
    this.setState({ bets: bets, balance: st.balance - v, status: 'Place your bets', win: false });
  }
  wins(key, r) {
    const n = Number(key);
    if (!isNaN(n) && key !== '') return n === r ? 36 : 0;
    if (r === 0) return 0;
    if (key === 'red') return this.isRed(r) ? 2 : 0;
    if (key === 'black') return this.isRed(r) ? 0 : 2;
    if (key === 'odd') return r % 2 === 1 ? 2 : 0;
    if (key === 'even') return r % 2 === 0 ? 2 : 0;
    if (key === 'low') return r <= 18 ? 2 : 0;
    if (key === 'high') return r >= 19 ? 2 : 0;
    if (key === 'd1') return r <= 12 ? 3 : 0;
    if (key === 'd2') return r >= 13 && r <= 24 ? 3 : 0;
    if (key === 'd3') return r >= 25 ? 3 : 0;
    if (key === 'c1') return r % 3 === 1 ? 3 : 0;
    if (key === 'c2') return r % 3 === 2 ? 3 : 0;
    if (key === 'c3') return r % 3 === 0 ? 3 : 0;
    return 0;
  }
  renderVals() {
    const s = this.state;
    const felt = 'var(--felt, #0E6A44)';
    const cells = [];
    const cell = (key, col, row, opts) => {
      cells.push(Object.assign({
        key: key, col: col, row: row, bg: felt, size: '13px', isText: true, isDiamond: false, diamond: 'none',
        mode: 'horizontal-tb', turn: 'none', label: '', has: !!s.bets[key],
        amount: s.bets[key] ? this.short(s.bets[key]) : '', chipCls: this.chipFor(s.bets[key] || 0),
        pick: () => this.add(key)
      }, opts));
    };
    cell('0', '3 / 6', '1', { label: '0', bg: this.colour(0), size: '17px', aria: 'Bet on 0, green' });
    for (let n = 1; n <= 36; n++) {
      cell(String(n), String(3 + ((n - 1) % 3)), String(2 + Math.floor((n - 1) / 3)),
        { label: String(n), bg: this.colour(n), size: '16px', aria: 'Bet on ' + n + ', ' + (this.isRed(n) ? 'red' : 'black') });
    }
    ['c1', 'c2', 'c3'].forEach((k, i) => cell(k, String(3 + i), '14', { label: '2 to 1', size: '12px', aria: 'Bet on column ' + (i + 1) + ', pays 2 to 1' }));
    const vertical = { mode: 'vertical-rl', turn: 'rotate(180deg)' };
    [['d1', '1st 12', '2 / 6'], ['d2', '2nd 12', '6 / 10'], ['d3', '3rd 12', '10 / 14']].forEach((d) =>
      cell(d[0], '2', d[2], Object.assign({ label: d[1], size: '12px', aria: 'Bet on ' + d[1] + ', pays 2 to 1' }, vertical)));
    [['low', '1-18', '2 / 4'], ['even', 'EVEN', '4 / 6'], ['red', '', '6 / 8'], ['black', '', '8 / 10'], ['odd', 'ODD', '10 / 12'], ['high', '19-36', '12 / 14']].forEach((o) => {
      const isRedBlack = o[0] === 'red' || o[0] === 'black';
      cell(o[0], '1', o[2], Object.assign({
        label: o[1], size: '11px', isText: !isRedBlack, isDiamond: isRedBlack,
        diamond: o[0] === 'red' ? '#C8102E' : '#111111',
        aria: 'Bet on ' + (o[1] || o[0]) + ', pays even money'
      }, vertical));
    });
    const staked = this.staked(s.bets);
    const lastTotal = s.lastBets ? this.staked(s.lastBets) : 0;
    const chip = s.chip || 100;
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      showHelp: !!this.state.help,
      openHelp: () => this.setState({ help: true }),
      closeHelp: () => this.setState({ help: false }),
      balance: s.balance.toLocaleString('en-GB'),
      status: s.status,
      statusColour: s.win ? '#FFC93C' : '#FFF4DC',
      history: s.history.map((n, i) => ({ n: n, bg: this.colour(n), size: i === 0 ? '30px' : '24px', font: i === 0 ? '15px' : '11px' })),
      cells: cells,
      staked: staked.toLocaleString('en-GB'),
      chipText: chip.toLocaleString('en-GB'),
      chipRow: this.denoms().map((v) => ({
        label: this.short(v), cls: 'chip-' + this.chipKey(v), on: chip === v,
        off: s.spinning || v > s.balance,
        opacity: v > s.balance ? 0.35 : 1,
        aria: 'Bet ' + v.toLocaleString('en-GB') + ' a tap',
        ring: chip === v ? '3px solid #FFC93C' : '0 solid transparent',
        lift: chip === v ? 'translateY(-3px)' : 'none',
        pick: () => this.setState({ chip: v })
      })),
      canClear: staked > 0 || !lastTotal,
      canRebet: staked === 0 && lastTotal > 0,
      rebetOff: s.spinning || lastTotal > s.balance,
      rebetOpacity: lastTotal > s.balance ? 0.4 : 1,
      broke: !s.spinning && staked === 0 && s.balance < 10,
      restockText: typeof APP !== 'undefined' && APP.restockText ? APP.restockText() : 'Free chips every 5 hours',
      rebet: () => {
        const st = this.state;
        if (st.spinning || !st.lastBets) return;
        const need = this.staked(st.lastBets);
        if (need > st.balance) { this.setState({ status: 'Not enough chips to rebet ' + need.toLocaleString('en-GB'), win: false }); return; }
        this.setState({ bets: Object.assign({}, st.lastBets), balance: st.balance - need, status: 'Place your bets', win: false });
      },
      busy: s.spinning,
      spinBg: s.spinning ? '#8A6A2A' : 'linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B)',
      wheelRot: 'rotate(' + s.wheelDeg + 'deg)',
      ballRot: 'rotate(' + s.ballDeg + 'deg)',
      wheelMove: reduce || !s.spinning ? 'none' : 'transform 3s cubic-bezier(0.2, 0.7, 0.25, 1)',
      ballMove: reduce || !s.spinning ? 'none' : 'transform 3s cubic-bezier(0.15, 0.55, 0.2, 1)',
      wheelAlt: 'Roulette wheel. Ball on ' + s.history[0],
      clear: () => {
        const st = this.state;
        if (st.spinning) return;
        this.setState({ bets: {}, balance: st.balance + this.staked(st.bets), status: 'Place your bets', win: false });
      },
      spin: () => {
        const first = this.state;
        if (first.spinning) return;
        const firstStake = this.staked(first.bets);
        if (firstStake === 0) { this.setState({ status: 'Tap the table to bet first' }); return; }
        this.ask(firstStake, first.balance + firstStake, () => this.spinNow());
      }
    };
  }
  spinNow() {
    const st = this.state;
    if (st.spinning) return;
    const r = this.rand(37);
    const bets = st.bets;
    const stake = this.staked(bets);
    if (stake === 0) { this.setState({ status: 'Tap the table to bet first' }); return; }
    let back = 0;
    Object.keys(bets).forEach((k) => { back += bets[k] * this.wins(k, r); });
    const name = r === 0 ? 'Green' : (this.isRed(r) ? 'Red' : 'Black');
    const net = back - stake;
    const turnsBall = st.ballDeg - (st.ballDeg % 360) + 3 * 360 + this.angleOf(r);
    const done = () => this.setState({
      spinning: false,
      pending: 0,
      balance: this.state.balance + back,
      spins: this.state.spins + 1,
      history: [r].concat(this.state.history).slice(0, 5),
      lastBets: bets,
      bets: {},
      win: net > 0,
      status: r + ' ' + name + (back > 0 ? ' · Paid ' + back.toLocaleString('en-GB') + (net > 0 ? '!' : '') : ' · No win this time')
    });
    const reduceNow = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceNow) { this.setState({ ballDeg: turnsBall }); done(); return; }
    this.setState({ spinning: true, pending: back, status: 'No more bets…', win: false, ballDeg: turnsBall, wheelDeg: st.wheelDeg - 720 });
    this.timers.push(setTimeout(done, 3050));
  }
}

return Component;
} };

APP.screens["Slots"] = { template: "<div style=\"position: relative; width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 35%, #2A1608 0%, #140B05 70%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; box-sizing: border-box; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 24px\">Slots</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <button type=\"button\" onClick=\"{{openHelp}}\" aria-label=\"How to play\" title=\"How to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 700 21px Georgia, 'Times New Roman', serif; cursor: pointer\">?</button>\n      <button type=\"button\" onClick=\"{{openPays}}\" aria-label=\"Pay table and rules\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 800 18px Georgia, serif; cursor: pointer\">i</button>\n      <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; box-sizing: border-box; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\" stroke=\"#8A5A00\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#5A3400\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#5A3400\"></circle></svg>\n        <span>{{balance}}</span>\n      </div>\n    </div>\n  </header>\n\n  <div role=\"radiogroup\" aria-label=\"Choose a machine\" style=\"display: flex; gap: 8px; overflow-x: auto; padding: 6px 20px 10px; flex-shrink: 0\">\n    <sc-for list=\"{{machines}}\" as=\"x\" hint-placeholder-count=\"6\">\n      <button type=\"button\" role=\"radio\" aria-checked=\"{{x.on}}\" onClick=\"{{x.pick}}\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; border: {{x.border}}; background: {{x.bg}}; color: {{x.fg}}; box-shadow: {{x.shadow}}; font: 800 14px Inter, system-ui, sans-serif; white-space: nowrap; cursor: pointer\">{{x.name}}</button>\n    </sc-for>\n  </div>\n\n  <section aria-label=\"{{m.name}} machine\" style=\"margin: 2px 12px 0; padding: 10px; border-radius: 30px; position: relative; isolation: isolate; background: linear-gradient(180deg, {{m.bodyLight}} 0%, {{m.body}} 40%, {{m.bodyDark}} 100%) padding-box, {{m.frame}} border-box; border: 6px solid transparent; box-shadow: 0 0 0 3px #1A0C02, inset 0 2px 0 rgba(255,255,255,0.25), 0 0 40px {{m.halo}}; display: flex; flex-direction: column; gap: 6px\">\n    <div class=\"tex-grain\" aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none\"></div>\n    <div aria-hidden=\"true\" style=\"display: flex; justify-content: space-between; padding: 0 6px\">\n      <sc-for list=\"{{bulbs}}\" as=\"b\" hint-placeholder-count=\"16\">\n        <span class=\"{{b.cls}}\" style=\"width: 10px; height: 10px; border-radius: 5px; background: {{m.bulb}}; box-shadow: 0 0 8px {{m.glow}}\"></span>\n      </sc-for>\n    </div>\n    <div style=\"text-align: center\">\n      <div class=\"gb-title\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 32px; line-height: 1.05; letter-spacing: 1px\">{{m.title}}</div>\n      <sc-if value=\"{{inFree}}\" hint-placeholder-val=\"{{ false }}\">\n        <div style=\"display: inline-flex; margin-top: 3px; height: 22px; padding: 0 12px; border-radius: 11px; background: #FFC93C; color: #1A1405; align-items: center; font-size: 12px; font-weight: 800\">FREE SPINS \u00b7 {{free}} left</div>\n      </sc-if>\n      <sc-if value=\"{{notFree}}\" hint-placeholder-val=\"{{ true }}\">\n        <div style=\"margin-top: 3px; font-size: 12px; font-weight: 700; color: {{m.sub}}\">10 lines \u00b7 {{m.tagline}}</div>\n      </sc-if>\n    </div>\n\n    <div style=\"padding: 6px 10px; border-radius: 12px; background: rgba(0,0,0,0.38); display: flex; flex-direction: column; gap: 4px\">\n      <div style=\"display: flex; justify-content: space-between; font-size: 12px; font-weight: 700\"><span style=\"color: {{m.sub}}\">{{m.trailName}}</span><span>Prizes \u00d7{{mult}}</span></div>\n      <div style=\"display: flex; justify-content: space-between; align-items: flex-start\">\n        <sc-for list=\"{{trail}}\" as=\"t\" hint-placeholder-count=\"12\">\n          <div style=\"width: 22px; display: flex; flex-direction: column; align-items: center; gap: 1px\">\n            <span style=\"width: {{t.size}}; height: {{t.size}}; border-radius: 50%; background: {{t.bg}}; border: 2px solid {{t.ring}}; box-shadow: {{t.glow}}; box-sizing: border-box\"></span>\n            <span style=\"font-size: 10px; font-weight: 800; color: {{m.sub}}; min-height: 12px\">{{t.label}}</span>\n          </div>\n        </sc-for>\n      </div>\n    </div>\n\n    <div style=\"position: relative; padding: 6px 4px; border-radius: 14px; background: #0B0602; border: 3px solid {{m.trim}}; box-shadow: inset 0 0 12px rgba(0,0,0,0.9); display: flex; gap: 4px\">\n      <div aria-hidden=\"true\" style=\"width: 16px; flex-shrink: 0; display: flex; flex-direction: column\">\n        <sc-for list=\"{{leftMarks}}\" as=\"g\" hint-placeholder-count=\"3\">\n          <div style=\"height: 60px; display: flex; flex-direction: column; justify-content: center; gap: 2px\">\n            <sc-for list=\"{{g.tabs}}\" as=\"t\" hint-placeholder-count=\"3\"><span style=\"height: 12px; border-radius: 3px; background: {{t.bg}}; color: #1A0C02; outline: {{t.ring}}; font-size: 8px; font-weight: 800; display: flex; align-items: center; justify-content: center\">{{t.n}}</span></sc-for>\n          </div>\n        </sc-for>\n      </div>\n      <div role=\"img\" aria-label=\"{{reelsLabel}}\" style=\"flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px\">\n        <sc-for list=\"{{reels}}\" as=\"r\" hint-placeholder-count=\"5\">\n          <div style=\"position: relative; height: 180px; overflow: hidden; border-radius: 6px; background: linear-gradient(180deg, #7D7466 0%, #EFE6D6 15%, #FFFFFF 50%, #EFE6D6 85%, #7D7466 100%)\">\n            <sc-if value=\"{{r.spinning}}\" hint-placeholder-val=\"{{ false }}\">\n              <div class=\"gb-strip\">\n                <sc-for list=\"{{r.strip}}\" as=\"c\" hint-placeholder-count=\"6\">\n                  <div style=\"height: 60px; display: flex; align-items: center; justify-content: center\">\n                    <img src=\"{{c.img}}\" alt=\"\" style=\"width: 46px; height: 46px; object-fit: contain; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.35))\">\n                  </div>\n                </sc-for>\n              </div>\n            </sc-if>\n            <sc-if value=\"{{r.still}}\" hint-placeholder-val=\"{{ true }}\">\n              <div style=\"display: flex; flex-direction: column\">\n                <sc-for list=\"{{r.cells}}\" as=\"c\" hint-placeholder-count=\"3\">\n                  <div class=\"{{c.cls}}\" style=\"position: relative; height: 60px; box-sizing: border-box; border-radius: 8px; background: {{c.bg}}; border: 2px solid {{c.border}}; display: flex; align-items: center; justify-content: center\">\n                    <img src=\"{{c.img}}\" alt=\"\" style=\"width: 46px; height: 46px; object-fit: contain; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.35))\">\n                    <sc-if value=\"{{c.hasValue}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); height: 15px; padding: 0 5px; border-radius: 8px; background: #1A0C02; color: #FFC93C; font-size: 10px; font-weight: 800; display: flex; align-items: center\">{{c.value}}</span></sc-if>\n                  </div>\n                </sc-for>\n              </div>\n            </sc-if>\n          </div>\n        </sc-for>\n      </div>\n      <div aria-hidden=\"true\" style=\"width: 16px; flex-shrink: 0; display: flex; flex-direction: column\">\n        <sc-for list=\"{{rightMarks}}\" as=\"g\" hint-placeholder-count=\"3\">\n          <div style=\"height: 60px; display: flex; flex-direction: column; justify-content: center; gap: 2px\">\n            <sc-for list=\"{{g.tabs}}\" as=\"t\" hint-placeholder-count=\"3\"><span style=\"height: 12px; border-radius: 3px; background: {{t.bg}}; color: #1A0C02; outline: {{t.ring}}; font-size: 8px; font-weight: 800; display: flex; align-items: center; justify-content: center\">{{t.n}}</span></sc-for>\n          </div>\n        </sc-for>\n      </div>\n      <div aria-hidden=\"true\" style=\"position: absolute; inset: 6px 24px; border-radius: 8px; pointer-events: none; background: linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 30%)\"></div>\n    </div>\n\n    <div aria-hidden=\"true\" style=\"display: flex; justify-content: space-between; padding: 0 6px\">\n      <sc-for list=\"{{bulbs}}\" as=\"b\" hint-placeholder-count=\"16\">\n        <span class=\"{{b.cls2}}\" style=\"width: 10px; height: 10px; border-radius: 5px; background: {{m.bulb}}; box-shadow: 0 0 8px {{m.glow}}\"></span>\n      </sc-for>\n    </div>\n  </section>\n\n  <div role=\"status\" style=\"padding: 10px 20px 0; min-height: 24px; text-align: center; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 17px; color: {{statusColour}}\">{{status}}</div>\n  <div style=\"margin: 6px 20px 0; padding: 6px 10px; border-radius: 10px; background: #050302; border: 2px solid #5A3C16; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: center; font-variant-numeric: tabular-nums\">\n    <div><div style=\"font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #C9A868\">CREDITS</div><div style=\"font-size: 17px; font-weight: 800; color: #FFB020\">{{balance}}</div></div>\n    <div><div style=\"font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #C9A868\">TOTAL BET</div><div style=\"font-size: 17px; font-weight: 800; color: #FFB020\">{{total}}</div></div>\n    <div><div style=\"font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #C9A868\">WIN</div><div style=\"font-size: 17px; font-weight: 800; color: #FFB020\">{{lastWin}}</div></div>\n  </div>\n\n  <sc-if value=\"{{broke}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"status\" style=\"margin: 8px 20px 0; display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: #2E1C0C; border: 1px solid #8A6A2A\">\n      <div style=\"flex: 1; min-width: 0; font-size: 14px; line-height: 1.35\"><strong style=\"color: #FFC93C\">You're out of chips.</strong><br><span style=\"color: #E8D6B0\">{{restockText}}</span></div>\n      <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; display: flex; align-items: center; font-weight: 800; font-size: 15px\">Get chips</a>\n    </div>\n  </sc-if>\n  <div style=\"margin-top: auto; flex-shrink: 0; display: flex; align-items: center; gap: 12px; padding: 8px 20px 26px\">\n    <div style=\"display: flex; flex-direction: column; gap: 4px\">\n      <span style=\"font-size: 11px; font-weight: 600; color: #D2BC92\">Line bet \u00d7 10 lines</span>\n      <div style=\"display: flex; align-items: center; gap: 4px; padding: 3px; border-radius: 24px; background: #2E1C0C; border: 1px solid #5A3C16\">\n        <button type=\"button\" onClick=\"{{less}}\" disabled=\"{{betLocked}}\" aria-label=\"Lower line bet\" style=\"width: 44px; height: 44px; border: 0; border-radius: 22px; background: #44290F; color: #FFF4DC; font: 800 20px Inter, system-ui, sans-serif; cursor: pointer\">\u2212</button>\n        <span style=\"min-width: 40px; text-align: center; font-weight: 800; font-size: 17px\">{{lineBet}}</span>\n        <button type=\"button\" onClick=\"{{more}}\" disabled=\"{{betLocked}}\" aria-label=\"Raise line bet\" style=\"width: 44px; height: 44px; border: 0; border-radius: 22px; background: #44290F; color: #FFF4DC; font: 800 20px Inter, system-ui, sans-serif; cursor: pointer\">+</button>\n      </div>\n    </div>\n    <button type=\"button\" class=\"{{spinCls}}\" onClick=\"{{spin}}\" disabled=\"{{busy}}\" aria-label=\"{{spinAria}}\" style=\"width: 84px; height: 84px; flex-shrink: 0; border-radius: 50%; border: 4px solid #FFF0B8; background: {{spinBg}}; color: #2A1600; box-shadow: 0 4px 0 #7A4A00; font-family: 'Bricolage Grotesque', sans-serif; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1\">\n      <span style=\"font-weight: 800; font-size: 21px\">{{spinLabel}}</span>\n      <span style=\"font-family: Inter, sans-serif; font-weight: 700; font-size: 11px; margin-top: 3px\">{{spinSub}}</span>\n    </button>\n    <button type=\"button\" onClick=\"{{maxBet}}\" disabled=\"{{betLocked}}\" style=\"flex: 1; height: 56px; border: 2px solid #E8A81C; border-radius: 16px; background: #2E1C0C; color: #FFC93C; font: 800 15px Inter, system-ui, sans-serif; cursor: pointer\">Max bet</button>\n  </div>\n\n  <sc-if value=\"{{showBig}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-label=\"Big win\" style=\"position: absolute; inset: 0; background: rgba(10,5,0,0.84); display: flex; align-items: center; justify-content: center; overflow: hidden\">\n      <sc-for list=\"{{coins}}\" as=\"k\" hint-placeholder-count=\"14\">\n        <span class=\"gb-coin\" style=\"position: absolute; top: {{k.top}}; left: {{k.left}}; width: 26px; height: 26px; box-sizing: border-box; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #FFF2B8, #FFC93C 45%, #C98A00); border: 3px dashed #8A5A00; animation-delay: {{k.delay}}\"></span>\n      </sc-for>\n      <div class=\"gb-pop\" style=\"position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0 24px\">\n        <div class=\"gb-title\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 64px; line-height: 1\">BIG WIN!</div>\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 40px; color: #FFFFFF\">+{{bigAmount}}</div>\n        <div style=\"font-size: 15px; color: #FFE7B0\">{{bigLine}}</div>\n        <button type=\"button\" onClick=\"{{closeOverlay}}\" style=\"margin-top: 10px; height: 52px; padding: 0 36px; border: 0; border-radius: 26px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); box-shadow: 0 3px 0 #7A4A00; color: #2A1600; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Collect</button>\n      </div>\n    </div>\n  </sc-if>\n\n  <sc-if value=\"{{showFree}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-label=\"Free spins won\" style=\"position: absolute; inset: 0; background: rgba(10,5,0,0.84); display: flex; align-items: center; justify-content: center\">\n      <div class=\"gb-pop\" style=\"text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0 28px\">\n        <img src=\"{{scatter.img}}\" alt=\"\" style=\"width: 104px; height: 104px; object-fit: contain; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.6))\">\n        <div class=\"gb-title\" style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 40px; line-height: 1\">{{freeAward}} FREE SPINS</div>\n        <div style=\"font-size: 15px; line-height: 1.4; color: #FFE7B0\">You landed {{m.scatterName}}. Free spins cost nothing, and every {{m.wildName}} moves the trail to boost prizes.</div>\n        <button type=\"button\" onClick=\"{{closeOverlay}}\" style=\"margin-top: 10px; height: 52px; padding: 0 36px; border: 0; border-radius: 26px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); box-shadow: 0 3px 0 #7A4A00; color: #2A1600; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Start free spins</button>\n      </div>\n    </div>\n  </sc-if>\n\n  <sc-if value=\"{{showPays}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-label=\"Pay table\" style=\"position: absolute; inset: 0; background: rgba(10,5,0,0.9); display: flex; flex-direction: column; padding: 24px 20px; box-sizing: border-box; gap: 12px\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center\">\n        <h2 class=\"gb-title\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px\">Pay table</h2>\n        <button type=\"button\" onClick=\"{{closeOverlay}}\" aria-label=\"Close pay table\" style=\"width: 44px; height: 44px; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <p style=\"margin: 0; font-size: 13px; color: #D2BC92\">{{m.name}} \u00b7 wins shown for your line bet of {{lineBet}}. Lines pay left to right.</p>\n      <div style=\"display: flex; flex-direction: column; gap: 6px\">\n        <sc-for list=\"{{payRows}}\" as=\"p\" hint-placeholder-count=\"5\">\n          <div style=\"display: flex; align-items: center; gap: 12px; padding: 8px 12px; border-radius: 12px; background: #24160B; border: 1px solid #5A3C16\">\n            <div style=\"width: 44px; height: 44px; border-radius: 8px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0\">\n              <img src=\"{{p.img}}\" alt=\"\" style=\"width: 38px; height: 38px; object-fit: contain\">\n            </div>\n            <div style=\"flex: 1; font-size: 14px; font-weight: 700\">{{p.label}}</div>\n            <div style=\"font-size: 13px; text-align: right; line-height: 1.4; font-variant-numeric: tabular-nums; white-space: pre-line\">{{p.pays}}</div>\n          </div>\n        </sc-for>\n      </div>\n      <ul style=\"margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.5; color: #E8D6B0\">\n        <li>{{m.wildCap}} is wild. Each one on the reels collects every {{m.prizeName}} prize in view.</li>\n        <li>In free spins, each {{m.wildName}} moves the trail on. Steps 4, 8 and 12 boost prizes \u00d72, \u00d73 and \u00d710.</li>\n        <li>3, 4 or 5 {{m.scatterName}} anywhere give 15, 20 or 30 free spins.</li>\n        <li>Every spin is random. Return to player is about 96%, and about 1 spin in 2.5 wins something.</li>\n      </ul>\n    </div>\n  </sc-if>\n  <sc-if value=\"{{showHelp}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-modal=\"true\" aria-label=\"How to play Slot machines\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(12,6,2,0.96); display: flex; flex-direction: column\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 20px 12px; border-bottom: 1px solid #5A3C16\">\n        <div><div style=\"font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #D2BC92\">How to play</div><h2 class=\"gb-title\" style=\"margin: 2px 0 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">Slot machines</h2></div>\n        <button type=\"button\" onClick=\"{{closeHelp}}\" aria-label=\"Close how to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 18px; font-size: 15px; line-height: 1.5; color: #F2E6CC\">\n        <p style=\"margin: 0; font-size: 16px; color: #FFF4DC\">Spin the reels and line up matching symbols across the paylines.</p>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How to play</h3>\n          <ol style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Choose a machine at the top. They all play the same way, with different symbols.</li>\n            <li>Set your <strong>line bet</strong> with \u2212 and +. Your total bet is your line bet times 10 lines. <strong>Max bet</strong> picks the highest bet.</li>\n            <li>Press <strong>SPIN</strong>. The reels stop one by one and any wins are added to your credits.</li>\n          </ol>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How you win</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Get 3, 4 or 5 matching symbols in a row on a payline, starting from the left-hand reel. The coloured numbers at the sides mark the 10 lines.</li>\n            <li>The {{m.wildName}} is wild. It can stand in for any symbol except prizes and {{m.scatterName}}.</li>\n            <li>Each {{m.prizeName}} shows a chip prize. Every {{m.wildName}} on the reels collects all the prizes you can see.</li>\n            <li>3, 4 or 5 {{m.scatterName}} anywhere give 15, 20 or 30 free spins.</li>\n            <li>In free spins, each {{m.wildName}} moves the trail. Steps 4, 8 and 12 multiply prizes by 2, 3 and 10.</li>\n          </ul>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Pay table and odds</h3>\n          <ul style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Tap <strong>i</strong> at the top to see what each symbol pays at your bet.</li>\n            <li>Every spin is random. About 1 spin in 2.5 wins something.</li>\n            <li>Return to player is about 96%. Over a long time, about 96 chips come back for every 100 you bet.</li>\n          </ul>\n        </section>\n      </div>\n      <div style=\"padding: 12px 20px 26px; border-top: 1px solid #5A3C16\"><button type=\"button\" onClick=\"{{closeHelp}}\" style=\"width: 100%; height: 52px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Got it, let's play</button></div>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.timers = [];
    this.state = { machine: 0, lineBet: 5, balance: 12450, grid: null, spinning: false, stopped: [true, true, true, true, true], trail: 0, free: 0, fsWon: 0, overlay: null, result: null, lastWin: 0 };
  }
  componentWillUnmount() {
    this.timers.forEach((t) => clearTimeout(t));
  }
  rand(n) {
    const c = typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues ? window.crypto : null;
    if (!c) return Math.floor(Math.random() * n);
    const buf = new Uint32Array(1);
    const limit = Math.floor(4294967296 / n) * n;
    let x;
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }
  library() {
    return {
      bell: { img: 'assets/symbols/bell.svg', name: 'bell', plural: 'bells', path: 'M12 2.5a6.5 6.5 0 0 0-6.5 6.5v5l-2.5 3.5h18L18.5 14V9A6.5 6.5 0 0 0 12 2.5z', colour: '#FFC93C', stroke: '#8A5A00', path2: 'M9.5 19.5a2.5 2.5 0 0 0 5 0z', colour2: '#C98A00' },
      red7: { img: 'assets/symbols/red7.svg', name: 'red 7', plural: '7s', text: '7', colour: '#E3202E', size: '36px', mid: '30px', glow: '1px 1px 0 #5A0000, -1px -1px 0 #5A0000, 1px -1px 0 #5A0000, -1px 1px 0 #5A0000' },
      blue7: { img: 'assets/symbols/blue7.svg', name: 'blue 7', plural: 'blue 7s', text: '7', colour: '#1F5FD1', size: '36px', mid: '30px', glow: '1px 1px 0 #0A1F4A, -1px -1px 0 #0A1F4A, 1px -1px 0 #0A1F4A, -1px 1px 0 #0A1F4A' },
      bar: { img: 'assets/symbols/bar.svg', name: 'BAR', plural: 'BARs', text: 'BAR', colour: '#FFE07A', size: '14px', mid: '12px', textBg: '#141414', pad: '5px 5px', smallPad: '4px 4px' },
      cherry: { img: 'assets/symbols/cherry.svg', name: 'cherry', plural: 'cherries', path: 'M7 13a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM17 11a4 4 0 1 1 0 8a4 4 0 1 1 0-8z', colour: '#E3202E', stroke: '#6A0000', path2: 'M6.2 13.2L12 3h2l-6 10.5zM16.4 11.1L13 3.5l1.8-.6 3.4 7.6z', colour2: '#2E9A46' },
      orange: { img: 'assets/symbols/orange.svg', name: 'orange', plural: 'oranges', path: 'M12 6a7.5 7.5 0 1 1 0 15a7.5 7.5 0 1 1 0-15z', colour: '#FF8A1F', stroke: '#8A3A00', path2: 'M12 6c.5-2.5 3-4 5.5-3.5C17 5 14.5 6.5 12 6z', colour2: '#2E9A46' },
      plum: { img: 'assets/symbols/plum.svg', name: 'plum', plural: 'plums', path: 'M12 5c4.5 0 7.5 3.6 7.5 8.2S16.3 21 12 21s-7.5-3.2-7.5-7.8S7.5 5 12 5z', colour: '#8E3FD0', stroke: '#3A0F6A', path2: 'M11.5 5.5L12.5 2h1.5l-1.2 3.6z', colour2: '#2E9A46' },
      grapes: { img: 'assets/symbols/grapes.svg', name: 'grapes', plural: 'grapes', path: 'M5.7 8a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM12.7 8a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM2.7 13a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM9.2 13a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM15.7 13a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM6.2 18a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0zM12.2 18a2.8 2.8 0 1 1 5.6 0a2.8 2.8 0 1 1-5.6 0z', colour: '#4CB82E', stroke: '#1F5A10', path2: 'M11.5 5L12 1.5h1.5L13 5z', colour2: '#8B5A2B' },
      goldbar: { img: 'assets/symbols/goldbar.svg', name: 'gold bar', plural: 'gold bars', path: 'M6 8h12l4 10H2z', colour: '#FFC93C', stroke: '#8A5A00', path2: 'M7.5 9.5h9l1 2.5h-11z', colour2: '#FFF2B8' },
      star: { img: 'assets/symbols/star.svg', name: 'star', plural: 'stars', path: 'M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z', colour: '#FFC93C', stroke: '#8A5A00', path2: '', colour2: 'none' },
      gem: { img: 'assets/symbols/gem.svg', name: 'gem', plural: 'gems', path: 'M6 4h12l4 6-10 11L2 10z', colour: '#1FA8E0', stroke: '#0A3F5A', path2: 'M6 4h12l-2 6H8z', colour2: '#A8ECFF' },
      heart: { img: 'assets/symbols/heart.svg', name: 'heart', plural: 'hearts', path: 'M12 21C7 17 2.5 13.4 2.5 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.5 2.6C21.5 13.4 17 17 12 21z', colour: '#F0306E', stroke: '#6A0026', path2: '', colour2: 'none' },
      coin: { img: 'assets/symbols/coin.svg', name: 'coin', plural: 'coins', path: 'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20z', colour: '#FFC93C', stroke: '#8A5A00', path2: 'M12 6a6 6 0 1 1 0 12a6 6 0 1 1 0-12z', colour2: '#E09A0B' },
      clover: { img: 'assets/symbols/clover.svg', name: 'clover', plural: 'clovers', path: 'M12 3a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM12 11a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM4 11a4 4 0 1 1 8 0a4 4 0 1 1-8 0zM12 11a4 4 0 1 1 8 0a4 4 0 1 1-8 0zM11 15h2l1 7h-4z', colour: '#2EB85C', stroke: '#0F5A2A', path2: '', colour2: 'none' }
    };
  }
  machineList() {
    return [
      { name: 'Golden Bells', title: 'GOLDEN BELLS', tagline: 'Bells collect cherries', body: '#6E1420', bodyLight: '#9A2230', bodyDark: '#3E0810', trim: '#E8A81C', frame: 'linear-gradient(135deg, #FFF3B0 0%, #C88A10 25%, #FFE58A 50%, #8A5A00 75%, #FFD86A 100%)', bulb: '#FFE07A', glow: '#FFC93C', halo: 'rgba(255,170,30,0.35)', sub: '#FFD98A', roles: { W: 'bell', C: 'cherry', Z: 'goldbar', H1: 'red7', H2: 'blue7', M: 'bar', L1: 'orange', L2: 'plum', L3: 'grapes' } },
      { name: 'Neon 7s', title: 'NEON 7s', tagline: 'Stars collect cherries', body: '#1C1226', bodyLight: '#2E1C40', bodyDark: '#0C0812', trim: '#FF3EA5', frame: 'linear-gradient(135deg, #FFD6EE 0%, #FF3EA5 25%, #FFC2E3 50%, #8A0F50 75%, #FF6FBE 100%)', bulb: '#FFB3DE', glow: '#FF3EA5', halo: 'rgba(255,62,165,0.35)', sub: '#FFB3DE', roles: { W: 'star', C: 'cherry', Z: 'gem', H1: 'red7', H2: 'blue7', M: 'bar', L1: 'plum', L2: 'grapes', L3: 'orange' } },
      { name: 'Gem Rush', title: 'GEM RUSH', tagline: 'Stars collect hearts', body: '#123068', bodyLight: '#1E4A94', bodyDark: '#08183A', trim: '#39C8F3', frame: 'linear-gradient(135deg, #D8F6FF 0%, #39C8F3 25%, #C2F0FF 50%, #0E5E7A 75%, #6FD8F7 100%)', bulb: '#C9F2FF', glow: '#39C8F3', halo: 'rgba(57,200,243,0.35)', sub: '#B9ECFF', roles: { W: 'star', C: 'heart', Z: 'goldbar', H1: 'gem', H2: 'coin', M: 'bar', L1: 'plum', L2: 'grapes', L3: 'orange' } },
      { name: 'Pirate Gold', title: 'PIRATE GOLD', tagline: 'Bells collect coins', body: '#4A2E0A', bodyLight: '#6E4612', bodyDark: '#241404', trim: '#E8A81C', frame: 'linear-gradient(135deg, #FFF3B0 0%, #C88A10 25%, #FFE58A 50%, #8A5A00 75%, #FFD86A 100%)', bulb: '#FFE07A', glow: '#FFC93C', halo: 'rgba(255,170,30,0.35)', sub: '#FFD98A', roles: { W: 'bell', C: 'coin', Z: 'goldbar', H1: 'red7', H2: 'star', M: 'bar', L1: 'orange', L2: 'plum', L3: 'grapes' } },
      { name: 'Space Spins', title: 'SPACE SPINS', tagline: 'Stars collect gems', body: '#2E1F78', bodyLight: '#4430A8', bodyDark: '#160E40', trim: '#B9A7FF', frame: 'linear-gradient(135deg, #F1ECFF 0%, #B9A7FF 25%, #E6DEFF 50%, #5A48A8 75%, #CBBDFF 100%)', bulb: '#E6DEFF', glow: '#B9A7FF', halo: 'rgba(185,167,255,0.35)', sub: '#DCD2FF', roles: { W: 'star', C: 'gem', Z: 'goldbar', H1: 'red7', H2: 'blue7', M: 'bar', L1: 'heart', L2: 'plum', L3: 'grapes' } },
      { name: 'Lucky Clover', title: 'LUCKY CLOVER', tagline: 'Clovers collect coins', body: '#0D5A3A', bodyLight: '#178256', bodyDark: '#06301E', trim: '#E8A81C', frame: 'linear-gradient(135deg, #FFF3B0 0%, #C88A10 25%, #FFE58A 50%, #8A5A00 75%, #FFD86A 100%)', bulb: '#FFE07A', glow: '#FFC93C', halo: 'rgba(255,170,30,0.35)', sub: '#FFD98A', roles: { W: 'clover', C: 'coin', Z: 'goldbar', H1: 'red7', H2: 'bell', M: 'bar', L1: 'heart', L2: 'orange', L3: 'grapes' } }
    ];
  }
  look(code, m, unit) {
    const isPrize = code.charAt(0) === 'C';
    const role = isPrize ? 'C' : code;
    const sym = this.library()[m.roles[role]];
    const num = isPrize && code.length > 1 ? Number(code.slice(1)) : 0;
    const val = num * unit;
    return {
      name: sym.name, plural: sym.plural, img: sym.img,
      isText: !!sym.text, isIcon: !sym.text,
      text: sym.text || '', size: sym.size || '0', mid: sym.mid || '0',
      colour: sym.colour, stroke: sym.stroke || 'none', textBg: sym.textBg || 'transparent', pad: sym.pad || '0', smallPad: sym.smallPad || '0',
      glow: sym.glow || 'none',
      path: sym.path || '', path2: sym.path2 || '', colour2: sym.colour2 || 'none',
      hasValue: val > 0, value: val.toLocaleString('en-GB')
    };
  }
  // ---------- slot maths: reel strips, pays and features ----------
  mathConfig() {
    return {
      counts: [
        { L1: 7, L2: 7, L3: 7, M: 5, H2: 4, H1: 3, W: 1, C: 3, Z: 1 },
        { L1: 7, L2: 7, L3: 7, M: 5, H2: 4, H1: 3, W: 1, C: 3, Z: 1 },
        { L1: 7, L2: 7, L3: 7, M: 5, H2: 4, H1: 3, W: 1, C: 3, Z: 1 },
        { L1: 7, L2: 7, L3: 7, M: 5, H2: 4, H1: 3, W: 1, C: 3, Z: 1 },
        { L1: 7, L2: 7, L3: 7, M: 5, H2: 4, H1: 3, W: 1, C: 3, Z: 1 }
      ],
      pays: { W: [0, 0, 0, 50, 200, 1000], H1: [0, 0, 0, 40, 150, 750], H2: [0, 0, 0, 25, 100, 400], M: [0, 0, 0, 15, 60, 250], L1: [0, 0, 0, 5, 25, 100], L2: [0, 0, 0, 5, 25, 100], L3: [0, 0, 0, 5, 25, 100] },
      prize: [[2, 33], [3, 27], [5, 17], [10, 11], [15, 6], [25, 4], [50, 1], [100, 1]],
      freeSpins: { 3: 15, 4: 20, 5: 30 },
      lines: [[1, 1, 1, 1, 1], [0, 0, 0, 0, 0], [2, 2, 2, 2, 2], [0, 1, 2, 1, 0], [2, 1, 0, 1, 2], [0, 0, 1, 2, 2], [2, 2, 1, 0, 0], [1, 0, 0, 0, 1], [1, 2, 2, 2, 1], [1, 0, 1, 2, 1]]
    };
  }
  strips() {
    if (this._strips) return this._strips;
    const cfg = this.mathConfig();
    let seed = 20261217;
    const lcg = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    this._strips = cfg.counts.map((counts) => {
      const strip = [];
      Object.keys(counts).forEach((k) => { for (let i = 0; i < counts[k]; i++) strip.push(k); });
      for (let i = strip.length - 1; i > 0; i--) { const j = Math.floor(lcg() * (i + 1)); const t = strip[i]; strip[i] = strip[j]; strip[j] = t; }
      return strip;
    });
    return this._strips;
  }
  prizeValue() {
    const table = this.mathConfig().prize;
    const totalW = table.reduce((a, p) => a + p[1], 0);
    let r = this.rand(totalW);
    for (let i = 0; i < table.length; i++) { if (r < table[i][1]) return table[i][0]; r -= table[i][1]; }
    return 1;
  }
  spinGrid() {
    return this.strips().map((strip) => {
      const n = strip.length;
      const stop = this.rand(n);
      return [strip[(stop - 1 + n) % n], strip[stop], strip[(stop + 1) % n]].map((code) => (code === 'C' ? 'C' + this.prizeValue() : code));
    });
  }
  stageMult(trail) {
    return trail >= 12 ? 10 : (trail >= 8 ? 3 : (trail >= 4 ? 2 : 1));
  }
  evaluate(grid, lineBet, inFree, trail) {
    const cfg = this.mathConfig();
    const base = (code) => (code.charAt(0) === 'C' ? 'C' : code);
    const lineWins = [];
    cfg.lines.forEach((def, li) => {
      const syms = def.map((row, r) => base(grid[r][row]));
      if (syms[0] === 'Z' || syms[0] === 'C') return;
      let wRun = 0;
      while (wRun < 5 && syms[wRun] === 'W') wRun++;
      const target = syms.find((x) => x !== 'W');
      let best = { amount: 0 };
      if (wRun >= 3) best = { sym: 'W', count: wRun, amount: cfg.pays.W[wRun] * lineBet };
      if (target && target !== 'Z' && target !== 'C') {
        let count = 0;
        while (count < 5 && (syms[count] === target || syms[count] === 'W')) count++;
        if (count >= 3 && cfg.pays[target][count] * lineBet > best.amount) best = { sym: target, count: count, amount: cfg.pays[target][count] * lineBet };
      }
      if (best.amount > 0) lineWins.push(Object.assign(best, { line: li + 1, cells: def.slice(0, best.count).map((row, r) => [r, row]) }));
    });
    const cells = [];
    let nW = 0, nZ = 0, prizeSum = 0;
    const wildCells = [], prizeCells = [], scatterCells = [];
    grid.forEach((col, r) => col.forEach((code, row) => {
      if (code === 'W') { nW++; wildCells.push([r, row]); }
      if (code === 'Z') { nZ++; scatterCells.push([r, row]); }
      if (code.charAt(0) === 'C') { prizeSum += Number(code.slice(1)); prizeCells.push([r, row]); }
    }));
    const total = lineBet * 10;
    const mult = inFree ? this.stageMult(trail) : 1;
    const collect = nW > 0 && prizeSum > 0 ? nW * prizeSum * lineBet * mult : 0;
    const freeAward = nZ >= 3 ? cfg.freeSpins[Math.min(nZ, 5)] : 0;
    const lineTotal = lineWins.reduce((a, w) => a + w.amount, 0);
    lineWins.forEach((w) => w.cells.forEach((c) => cells.push(c)));
    if (collect) wildCells.concat(prizeCells).forEach((c) => cells.push(c));
    if (freeAward) scatterCells.forEach((c) => cells.push(c));
    return {
      win: lineTotal + collect, lineWins: lineWins, lineTotal: lineTotal, collect: collect, mult: mult, nW: nW,
      freeAward: freeAward, cells: cells, newTrail: inFree ? Math.min(12, trail + nW) : trail
    };
  }
  idleGrid() {
    if (!this._idle) this._idle = this.spinGrid();
    return this._idle;
  }
  describe(res, m, unit) {
    const fmt = (n) => n.toLocaleString('en-GB');
    const words = { 3: 'three', 4: 'four', 5: 'five' };
    const parts = [];
    if (res.lineWins.length === 1) {
      const w = res.lineWins[0];
      parts.push('Line ' + w.line + ': ' + words[w.count] + ' ' + this.look(w.sym, m, unit).plural + ' pay ' + fmt(w.amount));
    } else if (res.lineWins.length > 1) {
      parts.push(res.lineWins.length + ' lines pay ' + fmt(res.lineTotal));
    }
    if (res.collect) parts.push(res.nW + ' ' + (res.nW > 1 ? this.look('W', m, unit).plural : this.look('W', m, unit).name) + ' collect ' + fmt(res.collect) + (res.mult > 1 ? ' (×' + res.mult + ')' : ''));
    if (res.freeAward) parts.push(res.freeAward + ' free spins!');
    return parts.length ? parts.join(' · ') : 'No win this spin';
  }
  finish(res, base) {
    const m = this.machineList()[base.machine];
    const total = base.lineBet * 10;
    let text = this.describe(res, m, base.lineBet);
    let free = base.free + res.freeAward;
    let trail = base.inFree ? res.newTrail : (res.freeAward ? 0 : base.trail);
    let fsWon = base.inFree ? base.fsWon + res.win : (res.freeAward ? 0 : base.fsWon);
    if (base.inFree && free === 0) {
      text += ' · Free spins over: you won ' + fsWon.toLocaleString('en-GB');
      trail = 0;
    }
    const big = res.win >= total * 20;
    this.setState({
      spinning: false, stopped: [true, true, true, true, true], pending: 0,
      balance: base.balance + res.win, lastWin: res.win, trail: trail, free: free, fsWon: fsWon,
      overlay: big ? 'big' : (res.freeAward ? 'free' : null),
      result: { text: text, win: res.win, cells: res.cells, lines: res.lineWins.map((w) => w.line), bigLine: this.describe(Object.assign({}, res, { freeAward: 0 }), m, base.lineBet), freeAward: res.freeAward }
    });
  }
  renderVals() {
    const s = this.state;
    const machines = this.machineList();
    const m = machines[s.machine];
    const lib = this.library();
    const grid = s.grid || this.idleGrid();
    const total = s.lineBet * 10;
    const unit = s.lineBet;
    const showWin = !s.spinning && s.result && s.result.cells.length > 0;
    const isWinCell = (ri, row) => showWin && s.result.cells.some((c) => c[0] === ri && c[1] === row);
    const strips = this.strips().map((st) => st.slice(0, 3));
    const reels = grid.map((col, ri) => {
      const spinning = s.spinning && !s.stopped[ri];
      return {
        spinning: spinning, still: !spinning,
        strip: strips[ri].concat(strips[ri]).map((code) => this.look(code, m, unit)),
        cells: col.map((code, row) => {
          const w = isWinCell(ri, row);
          return Object.assign(this.look(code, m, unit), {
            cls: w ? 'gb-win' : '',
            bg: w ? '#FFF1C2' : 'transparent',
            border: w ? '#E8A81C' : 'transparent'
          });
        })
      };
    });
    const lineColours = ['#FF3B3B', '#3FA9F5', '#2EB85C', '#FF9A2E', '#B15CF0', '#FFD23C', '#FF5FA2', '#2ED1C4', '#E8E8E8', '#C08A50'];
    const winLines = showWin && s.result.lines ? s.result.lines : [];
    const tab = (n) => ({ n: n, bg: lineColours[n - 1], ring: winLines.indexOf(n) !== -1 ? '2px solid #FFFFFF' : '0 solid transparent' });
    const leftMarks = [[2, 4, 6], [1, 8, 9, 10], [3, 5, 7]].map((g) => ({ tabs: g.map(tab) }));
    const rightMarks = [[2, 4, 7], [1, 8, 9, 10], [3, 5, 6]].map((g) => ({ tabs: g.map(tab) }));
    const mult = this.stageMult(s.trail);
    const trail = [];
    for (let i = 1; i <= 12; i++) {
      const lit = i <= s.trail;
      const stage = i === 4 || i === 8 || i === 12;
      trail.push({
        size: stage ? '20px' : '14px',
        bg: lit ? m.bulb : 'rgba(0,0,0,0.5)',
        ring: lit || stage ? m.trim : 'rgba(255,255,255,0.25)',
        glow: lit ? '0 0 10px ' + m.glow : 'none',
        label: i === 4 ? '×2' : (i === 8 ? '×3' : (i === 12 ? '×10' : ''))
      });
    }
    const bulbs = [];
    for (let i = 0; i < 16; i++) bulbs.push({ cls: i % 2 ? 'gb-bulb alt' : 'gb-bulb', cls2: i % 2 ? 'gb-bulb' : 'gb-bulb alt' });
    const coins = [];
    for (let i = 0; i < 14; i++) coins.push({ left: ((i * 29) % 96) + '%', top: ((i * 53) % 90) + '%', delay: (-(i * 0.27)).toFixed(2) + 's' });
    const busy = s.spinning || !!s.overlay;
    const inFree = s.free > 0;
    const cantPay = !inFree && total > s.balance;
    let status = inFree ? 'Free spin · ' + s.free + ' left' : '3 ' + this.look('Z', m, unit).plural + ' give free spins';
    let statusColour = '#E8D3A6';
    if (s.spinning) { status = 'Good luck!'; }
    else if (cantPay) { status = s.balance < 10 ? 'Not enough chips to spin' : 'Not enough chips. Lower your bet.'; statusColour = '#FF9A9A'; }
    else if (s.result) { status = s.result.text; statusColour = s.result.win > 0 || s.overlay === 'free' ? '#FFC93C' : '#E8D3A6'; }
    const lineBets = [1, 2, 5, 10, 20, 50];
    const bi = lineBets.indexOf(s.lineBet);
    const middle = grid.map((col) => this.look(col[1], m, unit).name).join(', ');
    const fmt = (n) => n.toLocaleString('en-GB');
    const payDefs = [['W', 'wild', [1000, 200, 50]], ['H1', '', [750, 150, 40]], ['H2', '', [400, 100, 25]], ['M', '', [250, 60, 15]], ['L1', 'Fruit and small symbols', [100, 25, 5]]];
    const payRows = payDefs.map((p) => {
      const l = this.look(p[0], m, unit);
      return Object.assign(l, {
        label: p[1] === 'wild' ? l.name.charAt(0).toUpperCase() + l.name.slice(1) + ' (wild)' : (p[1] || (l.name.charAt(0).toUpperCase() + l.name.slice(1))),
        pays: '5: ' + fmt(p[2][0] * s.lineBet) + ' · 4: ' + fmt(p[2][1] * s.lineBet) + '\n3: ' + fmt(p[2][2] * s.lineBet)
      });
    });
    const wildLook = this.look('W', m, unit);
    const prizeLook = this.look('C', m, unit);
    const scatterLook = this.look('Z', m, unit);
    return {
      balance: fmt(s.balance),
      m: Object.assign({}, m, {
        wildName: wildLook.name, wildPlural: wildLook.plural,
        wildCap: 'The ' + wildLook.name,
        prizeName: prizeLook.name,
        scatterName: scatterLook.plural,
        trailName: wildLook.name.charAt(0).toUpperCase() + wildLook.name.slice(1) + ' trail · free spins'
      }),
      scatter: scatterLook,
      lineBet: s.lineBet,
      total: fmt(total),
      bulbs: bulbs,
      trail: trail,
      mult: mult,
      reels: reels,
      leftMarks: leftMarks,
      rightMarks: rightMarks,
      reelsLabel: s.spinning ? 'Reels spinning' : 'Middle row: ' + middle,
      inFree: inFree, notFree: !inFree, free: s.free,
      status: status, statusColour: statusColour,
      lastWin: fmt(s.lastWin),
      busy: busy || cantPay,
      betLocked: busy || inFree,
      broke: !inFree && !s.spinning && s.balance < 10,
      restockText: typeof APP !== 'undefined' && APP.restockText ? APP.restockText() : 'Free chips every 5 hours',
      spinCls: busy || cantPay ? '' : 'gb-spin',
      spinBg: busy || cantPay ? '#8A6A2A' : 'radial-gradient(circle at 40% 30%, #FFF2B8 0%, #FFC93C 45%, #D98E00 100%)',
      spinLabel: inFree ? 'FREE' : 'SPIN',
      spinSub: inFree ? s.free + ' left' : fmt(total) + ' chips',
      spinAria: inFree ? 'Free spin, ' + s.free + ' left' : 'Spin for ' + fmt(total) + ' chips',
      showBig: s.overlay === 'big',
      showFree: s.overlay === 'free',
      showPays: s.overlay === 'pays',
      payRows: payRows,
      bigAmount: s.result ? fmt(s.result.win) : '0',
      bigLine: s.result ? s.result.bigLine : '',
      freeAward: s.result && s.result.freeAward ? s.result.freeAward : 10,
      coins: coins,
      machines: machines.map((x, i) => ({
        name: x.name, on: i === s.machine,
        bg: i === s.machine ? 'linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B)' : '#24160B',
        fg: i === s.machine ? '#2A1600' : '#FFF4DC',
        border: i === s.machine ? '0' : '1px solid #5A3C16',
        shadow: i === s.machine ? '0 2px 0 #7A4A00' : 'none',
        pick: () => { if (!this.state.spinning) this.setState({ machine: i, grid: null, result: null, trail: 0, free: 0, fsWon: 0, overlay: null, lastWin: 0 }); }
      })),
      showHelp: s.overlay === 'help',
      openHelp: () => { if (!this.state.spinning) this.setState({ overlay: 'help' }); },
      closeHelp: () => this.setState({ overlay: null }),
      openPays: () => { if (!this.state.spinning) this.setState({ overlay: 'pays' }); },
      closeOverlay: () => this.setState({ overlay: null }),
      // the bet is locked while the reels turn and during free spins, like a real machine
      less: () => { if (!busy && !inFree) this.setState({ lineBet: lineBets[Math.max(0, bi - 1)] }); },
      more: () => { if (!busy && !inFree) this.setState({ lineBet: lineBets[Math.min(lineBets.length - 1, bi + 1)] }); },
      maxBet: () => { if (!busy && !inFree) this.setState({ lineBet: lineBets[lineBets.length - 1] }); },
      spin: () => {
        const st = this.state;
        if (st.spinning || st.overlay) return;
        const stake = st.lineBet * 10;
        const freeSpin = st.free > 0;
        if (!freeSpin && stake > st.balance) return;
        const grid = this.spinGrid();
        const res = this.evaluate(grid, st.lineBet, freeSpin, st.trail);
        const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const base = {
          machine: st.machine, lineBet: st.lineBet, inFree: freeSpin, fsWon: st.fsWon,
          balance: freeSpin ? st.balance : st.balance - stake,
          free: freeSpin ? st.free - 1 : st.free,
          trail: st.trail
        };
        this.setState({
          grid: grid, result: null, pending: res.win,
          free: base.free, balance: base.balance,
          spinning: !reduce, stopped: reduce ? [true, true, true, true, true] : [false, false, false, false, false]
        });
        if (reduce) { this.finish(res, base); return; }
        [0, 1, 2, 3, 4].forEach((r) => {
          this.timers.push(setTimeout(() => {
            if (r === 4) { this.finish(res, base); return; }
            const stopped = this.state.stopped.slice();
            stopped[r] = true;
            this.setState({ stopped: stopped });
          }, 450 + r * 200));
        });
      }
    };
  }
}

return Component;
} };

APP.screens["ThreeCardPoker"] = { template: "<div style=\"position: relative; width: 390px; height: 844px; box-sizing: border-box; background: radial-gradient(ellipse at 50% 0%, #34190A 0%, #140B05 60%); color: #FFF4DC; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden\">\n  <header style=\"display: flex; align-items: center; justify-content: space-between; padding: 20px 20px 8px\">\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <a href=\"Main.dc.html\" aria-label=\"Back to lobby\" style=\"width: 44px; height: 44px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; justify-content: center\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"></path></svg>\n      </a>\n      <h1 class=\"gold-text\" style=\"margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 20px\">3 Card Poker</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px\">\n      <button type=\"button\" onClick=\"{{openHelp}}\" aria-label=\"How to play\" title=\"How to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #2E1C0C; border: 1px solid #5A3C16; color: #FFC93C; font: 700 21px Georgia, 'Times New Roman', serif; cursor: pointer\">?</button>\n      <div style=\"height: 44px; padding: 0 14px 0 8px; border-radius: 22px; background: #2E1C0C; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px\">\n        <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FFC93C\"></circle><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#1A1405\" stroke-width=\"2.4\" stroke-dasharray=\"3.2 3.08\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#1A1405\"></circle></svg>\n        <span>{{balance}}</span>\n      </div>\n    </div>\n  </header>\n\n  <section aria-label=\"Table\" class=\"table-rail\" style=\"--rail-w: 12px; position: relative; flex: 1; min-height: 0; margin: 8px 12px 0; border-radius: 28px; background: radial-gradient(ellipse at 50% 35%, var(--felt-hi, #2A5DB0) 0%, var(--felt, #16346B) 45%, var(--felt-lo, #0A1D40) 100%) padding-box, linear-gradient(175deg, var(--rail-1, #7A4020) 0%, var(--rail-2, #3A1A0C) 18%, var(--rail-3, #1E0C05) 50%, var(--rail-4, #3A1A0C) 82%, var(--rail-5, #5A2E14) 100%) border-box; border: 12px solid transparent; isolation: isolate; box-shadow: inset 0 0 0 2px var(--trim, rgba(232,168,28,0.85)), 0 0 0 2px #0A0400, 0 0 18px var(--rail-glow, transparent), inset 0 14px 30px rgba(0,0,0,0.35), 0 10px 24px rgba(0,0,0,0.55); display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 14px 12px 16px\">\n    <div class=\"tex-felt\" aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none\"></div>\n    <div style=\"display: flex; flex-direction: column; align-items: center; gap: 8px\">\n      <div style=\"display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; min-height: 26px\">Dealer\n        <sc-if value=\"{{showDealerHand}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"height: 26px; padding: 0 10px; border-radius: 13px; background: rgba(0,0,0,0.35); display: inline-flex; align-items: center; font-weight: 800\">{{dealerHand}}</span></sc-if>\n      </div>\n      <div style=\"display: flex; gap: 8px\">\n        <sc-for list=\"{{dealerCards}}\" as=\"c\" hint-placeholder-count=\"3\">\n          <sc-if value=\"{{c.back}}\" hint-placeholder-val=\"{{ true }}\">\n            <div aria-label=\"Face-down card\" style=\"width: 60px; height: 84px; box-sizing: border-box; border-radius: 8px; border: 4px solid #FFFFFF; background: repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), #A3172B; box-shadow: inset 0 0 0 2px #A3172B, 0 8px 16px rgba(0,0,0,0.45)\"></div>\n          </sc-if>\n          <sc-if value=\"{{c.face}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"position: relative; flex-shrink: 0; width: 60px; height: 84px; box-sizing: border-box; border-radius: 8px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 1px solid #D6CDBA; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 23px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n          </sc-if>\n        </sc-for>\n      </div>\n      <svg viewBox=\"0 0 340 30\" width=\"100%\" role=\"img\" aria-label=\"Dealer plays with Queen high or better\" style=\"display: block; max-width: 340px\"><defs><path id=\"tcA\" d=\"M 30 28 Q 170 2 310 28\"></path></defs><text font-family=\"Georgia, 'Times New Roman', serif\" font-size=\"10.5\" font-weight=\"700\" letter-spacing=\"1\" fill=\"#F3DC9A\" text-anchor=\"middle\"><textPath href=\"#tcA\" startOffset=\"50%\">DEALER QUALIFIES WITH QUEEN HIGH</textPath></text></svg>\n    </div>\n\n    <div style=\"width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 14px; background: rgba(0,0,0,0.28); display: flex; flex-direction: column; gap: 6px\">\n      <div style=\"font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #F3DC9A\">Pair Plus pays</div>\n      <div style=\"display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px\">\n        <sc-for list=\"{{pays}}\" as=\"p\" hint-placeholder-count=\"5\">\n          <div style=\"padding: 4px 2px; border-radius: 8px; background: {{p.bg}}; color: {{p.fg}}; display: flex; flex-direction: column; align-items: center; gap: 1px\">\n            <span style=\"font-size: 11px; white-space: nowrap\">{{p.label}}</span>\n            <span style=\"font-size: 14px; font-weight: 800\">{{p.pay}}</span>\n          </div>\n        </sc-for>\n      </div>\n      <div style=\"font-size: 11px; color: rgba(255,255,255,0.85)\">Ante bonus: straight 1:1 \u00b7 trips (3 of a kind) 4:1 \u00b7 straight flush 5:1</div>\n    </div>\n\n    <div style=\"display: flex; gap: 18px; justify-content: center\">\n      <sc-for list=\"{{spots}}\" as=\"s\" hint-placeholder-count=\"3\">\n        <div style=\"display: flex; flex-direction: column; align-items: center; gap: 4px\">\n          <div style=\"width: 60px; height: 60px; box-sizing: border-box; border-radius: 50%; border: 2px solid #F3DC9A; box-shadow: inset 0 0 0 4px rgba(243,220,154,0.12); display: flex; align-items: center; justify-content: center\">\n            <sc-if value=\"{{s.has}}\" hint-placeholder-val=\"{{ true }}\">\n              <div class=\"chip {{s.chip}}\" style=\"width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%; text-shadow: 0 1px 1px rgba(0,0,0,0.3); border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800\">{{s.amount}}</div>\n            </sc-if>\n          </div>\n          <span style=\"font-family: Georgia, 'Times New Roman', serif; font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #F3DC9A; text-transform: uppercase\">{{s.label}}</span>\n        </div>\n      </sc-for>\n    </div>\n\n    <div style=\"display: flex; flex-direction: column; align-items: center; gap: 8px\">\n      <div style=\"display: flex; gap: 8px\">\n        <sc-for list=\"{{playerCards}}\" as=\"c\" hint-placeholder-count=\"3\">\n          <sc-if value=\"{{c.back}}\" hint-placeholder-val=\"{{ true }}\">\n            <div aria-label=\"Face-down card\" style=\"width: 60px; height: 84px; box-sizing: border-box; border-radius: 8px; border: 4px solid #FFFFFF; background: repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.22) 0 1.5px, transparent 1.5px 6px), #A3172B; box-shadow: inset 0 0 0 2px #A3172B, 0 8px 16px rgba(0,0,0,0.45)\"></div>\n          </sc-if>\n          <sc-if value=\"{{c.face}}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"position: relative; flex-shrink: 0; width: 60px; height: 84px; box-sizing: border-box; border-radius: 8px; background: linear-gradient(160deg, #FFFFFF 0%, #F3EEE2 100%); border: 1px solid #D6CDBA; color: {{c.color}}; box-shadow: 0 1px 0 #B9AE98, 0 8px 16px rgba(0,0,0,0.45)\"><span style=\"position: absolute; top: 3px; left: 4px; display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span><sc-if value=\"{{c.isPip}}\" hint-placeholder-val=\"{{ true }}\"><sc-for list=\"{{c.pips}}\" as=\"p\" hint-placeholder-count=\"2\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"position: absolute; left: {{p.x}}; top: {{p.y}}; width: {{p.w}}; height: auto; aspect-ratio: 1; transform: translate(-50%, -50%) rotate({{p.rot}})\" aria-hidden=\"true\"><path d=\"{{p.path}}\"></path></svg></sc-for></sc-if><sc-if value=\"{{c.isFace}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 24%; bottom: 24%; left: 24%; right: 24%; border: 1.5px solid #1A1A1A; border-radius: 3px; background: linear-gradient(135deg, #FBE7B0 0%, #F2C866 50%, #FBE7B0 100%); box-shadow: inset 0 0 0 2px #FFF6DE; display: flex; align-items: center; justify-content: center; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 23px\">{{c.rank}}</span></sc-if><span style=\"position: absolute; bottom: 3px; right: 4px; transform: rotate(180deg); display: flex; flex-direction: column; align-items: center; line-height: 1; font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 16px\">{{c.rank}}<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"{{c.path}}\"></path></svg></span></div>\n          </sc-if>\n        </sc-for>\n      </div>\n      <span style=\"height: 30px; padding: 0 12px; border-radius: 15px; background: {{playerPillBg}}; color: {{playerPillFg}}; display: inline-flex; align-items: center; font-weight: 800; font-size: 14px\">{{playerHand}}</span>\n    </div>\n\n    <sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"position: absolute; left: 20px; right: 20px; top: 50%; transform: translateY(-50%); padding: 18px; border-radius: 20px; background: {{resultBg}}; color: #1A1405; text-align: center; box-shadow: 0 12px 30px rgba(0,0,0,0.45); display: flex; flex-direction: column; gap: 6px\">\n        <div style=\"font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px\">{{resultTitle}}</div>\n        <sc-for list=\"{{resultParts}}\" as=\"r\" hint-placeholder-count=\"3\">\n          <div style=\"font-size: 15px\">{{r.text}}</div>\n        </sc-for>\n      </div>\n    </sc-if>\n  </section>\n\n  <div style=\"flex-shrink: 0; padding: 12px 20px 26px; display: flex; flex-direction: column; gap: 10px\">\n    <sc-if value=\"{{broke}}\" hint-placeholder-val=\"{{ false }}\">\n      <div role=\"status\" style=\"display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: #2E1C0C; border: 1px solid #8A6A2A\">\n        <div style=\"flex: 1; min-width: 0; font-size: 14px; line-height: 1.35\"><strong style=\"color: #FFC93C\">You're out of chips.</strong><br><span style=\"color: #E8D6B0\">{{restockText}}</span></div>\n        <a href=\"DailyChips.dc.html\" style=\"flex-shrink: 0; height: 44px; padding: 0 16px; border-radius: 22px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; display: flex; align-items: center; font-weight: 800; font-size: 15px\">Get chips</a>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{betting}}\" hint-placeholder-val=\"{{ true }}\">\n      <div style=\"display: flex; flex-direction: column; gap: 10px\">\n        <div style=\"display: flex; align-items: center; justify-content: space-between\">\n          <span id=\"antelabel\" style=\"font-size: 14px; font-weight: 600; color: #D2BC92\">Ante</span>\n          <div role=\"radiogroup\" aria-labelledby=\"antelabel\" style=\"display: flex; gap: 6px\">\n            <sc-for list=\"{{antes}}\" as=\"b\" hint-placeholder-count=\"4\">\n              <button type=\"button\" role=\"radio\" aria-checked=\"{{b.on}}\" aria-label=\"Ante {{b.aria}} chips\" onClick=\"{{b.pick}}\" class=\"chip {{b.cls}}\" style=\"opacity: {{b.opacity}}; width: 48px; height: 48px; padding: 0; box-sizing: border-box; border-radius: 50%; border: 2px solid rgba(0,0,0,0.4); box-shadow: 0 2px 0 rgba(0,0,0,0.45); text-shadow: 0 1px 1px rgba(0,0,0,0.3); font: 800 12px Inter, system-ui, sans-serif; cursor: pointer; outline: {{b.ring}}; outline-offset: 3px\">{{b.label}}</button>\n            </sc-for>\n          </div>\n        </div>\n        <button type=\"button\" role=\"switch\" aria-checked=\"{{pairPlus.on}}\" onClick=\"{{pairPlus.toggle}}\" style=\"width: 100%; padding: 8px 12px; border-radius: 16px; border: 1px solid #5A3C16; background: #24160B; color: #FFF4DC; display: flex; align-items: center; gap: 12px; font-family: Inter, system-ui, sans-serif; cursor: pointer; text-align: left\"><span style=\"flex: 1; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-size: 15px; font-weight: 700\">Pair Plus side bet</span><span style=\"font-size: 12px; color: #D2BC92\">Same as your ante. Pays on a pair or better.</span></span><span style=\"width: 50px; height: 30px; flex-shrink: 0; border-radius: 15px; background: {{pairPlus.track}}; display: flex; align-items: center; justify-content: {{pairPlus.side}}; padding: 0 3px; box-sizing: border-box\"><span style=\"width: 24px; height: 24px; border-radius: 12px; background: #FFFFFF\"></span></span></button>\n        <button type=\"button\" onClick=\"{{deal}}\" disabled=\"{{cantDeal}}\" style=\"height: 56px; border: 0; border-radius: 16px; background: {{dealBg}}; color: {{dealFg}}; font-family: Inter, system-ui, sans-serif; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px\"><span style=\"font-weight: 800; font-size: 17px; line-height: 1.1\">Deal</span><span style=\"font-weight: 600; font-size: 12px\">{{dealNote}}</span></button>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{deciding}}\" hint-placeholder-val=\"{{ false }}\">\n      <div style=\"display: flex; flex-direction: column; gap: 10px\">\n        <p style=\"margin: 0; font-size: 14px; color: #E8D6B0; text-align: center\">Play to stay in (costs another {{ante}}), or fold and lose your ante.</p>\n        <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px\">\n          <button type=\"button\" onClick=\"{{fold}}\" style=\"height: 56px; border: 2px solid #8A6A2A; border-radius: 16px; background: transparent; color: #FFF4DC; font: 700 17px Inter, system-ui, sans-serif; cursor: pointer\">Fold</button>\n          <button type=\"button\" onClick=\"{{play}}\" style=\"height: 56px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Play {{ante}}</button>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value=\"{{notice}}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 13px; text-align: center; color: #FF9A9A\">{{notice}}</p></sc-if>\n    <sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ false }}\">\n      <button type=\"button\" onClick=\"{{again}}\" style=\"height: 56px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Deal again</button>\n    </sc-if>\n  </div>\n  <sc-if value=\"{{showHelp}}\" hint-placeholder-val=\"{{ false }}\">\n    <div role=\"dialog\" aria-modal=\"true\" aria-label=\"How to play Three Card Poker\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(12,6,2,0.96); display: flex; flex-direction: column\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 20px 12px; border-bottom: 1px solid #5A3C16\">\n        <div><div style=\"font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #D2BC92\">How to play</div><h2 class=\"gold-text\" style=\"margin: 2px 0 0; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 28px; line-height: 1.1\">Three Card Poker</h2></div>\n        <button type=\"button\" onClick=\"{{closeHelp}}\" aria-label=\"Close how to play\" style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid #5A3C16; background: #2E1C0C; color: #FFF4DC; font: 800 18px Inter, sans-serif; cursor: pointer\">\u2715</button>\n      </div>\n      <div style=\"flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 18px; font-size: 15px; line-height: 1.5; color: #F2E6CC\">\n        <p style=\"margin: 0; font-size: 16px; color: #FFF4DC\">You and the dealer each get three cards. Beat the dealer's hand to win.</p>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">How a hand works</h3>\n          <ol style=\"margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px\">\n            <li>Pick your <strong>Ante</strong> with the chips. Turn on <strong>Pair Plus</strong> if you want the extra side bet.</li>\n            <li>Press <strong>Deal</strong>. You see your three cards. The dealer's stay face down.</li>\n            <li>Press <strong>Fold</strong> to give up your Ante, or <strong>Play</strong> to stay in. Playing costs the same as your Ante.</li>\n            <li>The dealer turns over their cards. They need a Queen high or better to qualify.</li>\n          </ol>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Who wins</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Dealer does not qualify</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Ante 1 to 1, Play back</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>You beat the dealer</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Ante and Play 1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Dealer beats you</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Both lost</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Same hand</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Both back</span></div>\n          </div>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Hands, best first</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Straight flush: 3 in a row, one suit</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Best</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Three of a kind</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Straight: 3 in a row</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Flush: 3 of one suit</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Pair</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\"></span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>High card</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">Lowest</span></div>\n          </div>\n          <p style=\"margin: 0\">In this game a straight beats a flush. A, 2, 3 is the lowest straight.</p>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Bonus pays</h3>\n          <div style=\"border-radius: 12px; overflow: hidden; border: 1px solid #5A3C16\">\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; background: #24160B\"><span>Ante bonus: straight (when you Play)</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Ante bonus: three of a kind</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">4 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Ante bonus: straight flush</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">5 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Pair Plus: pair</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">1 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Pair Plus: flush</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">4 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Pair Plus: straight</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">6 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #24160B\"><span>Pair Plus: three of a kind</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">30 to 1</span></div>\n            <div style=\"display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-top: 1px solid #3A2610; background: #1C1108\"><span>Pair Plus: straight flush</span><span style=\"font-weight: 800; color: #FFC93C; text-align: right; white-space: nowrap\">40 to 1</span></div>\n          </div>\n          <p style=\"margin: 0\">Pair Plus only looks at your own cards, so it pays even if the dealer wins.</p>\n        </section>\n        <section style=\"display: flex; flex-direction: column; gap: 8px\">\n          <h3 style=\"margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #FFC93C\">Simple tip</h3>\n          <p style=\"margin: 0\">Play any hand of Queen, 6, 4 or better, and fold anything lower. That keeps the house edge to about 3.4%.</p>\n        </section>\n      </div>\n      <div style=\"padding: 12px 20px 26px; border-top: 1px solid #5A3C16\"><button type=\"button\" onClick=\"{{closeHelp}}\" style=\"width: 100%; height: 52px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B); color: #2A1600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 3px 0 #7A4A00; font: 800 17px Inter, system-ui, sans-serif; cursor: pointer\">Got it, let's play</button></div>\n    </div>\n  </sc-if>\n</div>", make: function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { phase: 'bet', ante: 100, pp: true, balance: 12450, hand: null, result: null };
  }
  rand(n) {
    const c = typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues ? window.crypto : null;
    if (!c) return Math.floor(Math.random() * n);
    const buf = new Uint32Array(1);
    const limit = Math.floor(4294967296 / n) * n;
    let x;
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }
  shuffled(decks) {
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const cards = [];
    for (let d = 0; d < decks; d++) ['s', 'h', 'd', 'c'].forEach((su) => ranks.forEach((r) => cards.push([r, su])));
    for (let i = cards.length - 1; i > 0; i--) {
      const j = this.rand(i + 1);
      const t = cards[i]; cards[i] = cards[j]; cards[j] = t;
    }
    return cards;
  }
  suitPaths() {
    return {
      s: 'M12 2C9 6 4 9 4 13.5a4 4 0 0 0 7 2.6L10 22h4l-1-5.9a4 4 0 0 0 7-2.6C20 9 15 6 12 2z',
      h: 'M12 21C7 17 2.5 13.4 2.5 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.5 2.6C21.5 13.4 17 17 12 21z',
      d: 'M12 2l8 10-8 10-8-10z',
      c: 'M12 3a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM7 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM17 9a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM8 13l4-5 4 5zM11 13h2l1.5 8h-5z'
    };
  }
  pipLayout(rank, path) {
    const L = 33, M = 50, R = 67;
    const maps = {
      '2': [[M, 22], [M, 78]],
      '3': [[M, 22], [M, 50], [M, 78]],
      '4': [[L, 22], [R, 22], [L, 78], [R, 78]],
      '5': [[L, 22], [R, 22], [M, 50], [L, 78], [R, 78]],
      '6': [[L, 22], [R, 22], [L, 50], [R, 50], [L, 78], [R, 78]],
      '7': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [L, 78], [R, 78]],
      '8': [[L, 22], [R, 22], [M, 36], [L, 50], [R, 50], [M, 64], [L, 78], [R, 78]],
      '9': [[L, 22], [R, 22], [L, 41], [R, 41], [M, 50], [L, 59], [R, 59], [L, 78], [R, 78]],
      '10': [[L, 22], [R, 22], [M, 32], [L, 41], [R, 41], [L, 59], [R, 59], [M, 68], [L, 78], [R, 78]]
    };
    if (rank === 'A') return [{ x: '50%', y: '50%', w: '42%', rot: '0deg', path: path }];
    return (maps[rank] || []).map((p) => ({ x: p[0] + '%', y: p[1] + '%', w: '19%', rot: p[1] > 50 ? '180deg' : '0deg', path: path }));
  }
  cardView(c) {
    const path = this.suitPaths()[c[1]];
    const court = ['J', 'Q', 'K'].indexOf(c[0]) !== -1;
    return {
      back: false, face: true, hidden: false, rank: c[0], path: path,
      color: (c[1] === 'h' || c[1] === 'd') ? '#C8102E' : '#141414',
      isFace: court, isPip: !court, pips: this.pipLayout(c[0], path)
    };
  }
  backView() {
    return { back: true, face: false, hidden: true, rank: '', path: '', color: '#141414', isFace: false, isPip: false, pips: [] };
  }
  value(r) {
    return { A: 14, K: 13, Q: 12, J: 11 }[r] || Number(r);
  }
  // Three Card Poker ranking: straight flush > three of a kind > straight > flush > pair > high card
  evaluate(cards) {
    const v = cards.map((c) => this.value(c[0])).sort((a, b) => b - a);
    const flush = cards[0][1] === cards[1][1] && cards[1][1] === cards[2][1];
    let straightHigh = 0;
    if (v[0] - 1 === v[1] && v[1] - 1 === v[2]) straightHigh = v[0];
    if (v[0] === 14 && v[1] === 3 && v[2] === 2) straightHigh = 3;
    const trips = v[0] === v[2];
    const pairVal = v[0] === v[1] ? v[0] : (v[1] === v[2] ? v[1] : 0);
    const names = { 14: 'Ace', 13: 'King', 12: 'Queen', 11: 'Jack', 10: '10', 9: '9', 8: '8', 7: '7', 6: '6', 5: '5', 4: '4', 3: '3', 2: '2' };
    const plural = { 14: 'Aces', 13: 'Kings', 12: 'Queens', 11: 'Jacks', 6: '6s' };
    const pl = (x) => plural[x] || names[x] + 's';
    if (straightHigh && flush) return { cat: 5, key: 'sf', score: [5, straightHigh], name: 'Straight flush' };
    if (trips) return { cat: 4, key: 'trips', score: [4, v[0]], name: 'Three ' + pl(v[0]) };
    if (straightHigh) return { cat: 3, key: 'straight', score: [3, straightHigh], name: 'Straight' };
    if (flush) return { cat: 2, key: 'flush', score: [2].concat(v), name: 'Flush, ' + names[v[0]] + ' high' };
    if (pairVal) {
      const kicker = v.find((x) => x !== pairVal);
      return { cat: 1, key: 'pair', score: [1, pairVal, kicker], name: 'Pair of ' + pl(pairVal) };
    }
    return { cat: 0, key: 'high', score: [0].concat(v), name: names[v[0]] + ' high' };
  }
  compare(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const x = a[i] || 0, y = b[i] || 0;
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }
  ask(amount, have, go) {
    if (typeof APP !== 'undefined' && APP.confirmBet) APP.confirmBet(amount, have, go); else go();
  }
  settle(played) {
    const s = this.state;
    if (s.phase !== 'decide' || !s.hand) return;
    const h = s.hand;
    const a = s.ante;
    if (played && s.balance < a) { this.setState({ notice: 'Not enough chips for the Play bet. You can fold.' }); return; }
    const ppPays = { pair: 1, flush: 4, straight: 6, trips: 30, sf: 40 };
    const bonusPays = { straight: 1, trips: 4, sf: 5 };
    const fmt = (n) => (n > 0 ? '+' : '−') + Math.abs(n).toLocaleString('en-GB');
    const p = this.evaluate(h.p);
    const d = this.evaluate(h.d);
    const qualifies = d.cat > 0 || d.score[1] >= 12;
    const parts = [];
    let back = 0;
    let title = '';
    const staked = a * (played ? 2 : 1) + (s.pp ? a : 0);
    if (!played) {
      parts.push('Ante ' + fmt(-a)); title = 'You folded';
    } else if (!qualifies) {
      back += a * 2 + a; parts.push('Ante ' + fmt(a)); parts.push('Play bet returned'); title = "Dealer doesn't qualify";
    } else {
      const c = this.compare(p.score, d.score);
      if (c > 0) { back += a * 4; parts.push('Ante ' + fmt(a)); parts.push('Play ' + fmt(a)); title = 'You win!'; }
      else if (c < 0) { parts.push('Ante ' + fmt(-a)); parts.push('Play ' + fmt(-a)); title = 'Dealer wins'; }
      else { back += a * 2; parts.push('Ante and Play returned'); title = 'Push'; }
    }
    if (played && bonusPays[p.key]) {
      const b = a * bonusPays[p.key]; back += b; parts.push('Ante bonus ' + fmt(b));
    }
    if (s.pp) {
      const m = ppPays[p.key];
      if (m) { back += a + a * m; parts.push('Pair Plus ' + fmt(a * m)); } else parts.push('Pair Plus ' + fmt(-a));
    }
    // ante (and pair plus) were taken at the deal; the play bet is taken now
    const net = back - staked;
    this.setState({
      phase: 'done', notice: '',
      balance: s.balance - (played ? a : 0) + back,
      result: { title: title + (net !== 0 ? ' ' + fmt(net) : ''), parts: parts, net: net, played: played }
    });
  }
  renderVals() {
    const s = this.state;
    const h = s.hand;
    const betting = s.phase === 'bet';
    const deciding = s.phase === 'decide';
    const done = s.phase === 'done';
    const chipColour = { 10: 'chip-10', 50: 'chip-50', 100: 'chip-100', 500: 'chip-500', 1000: 'chip-1k' };
    const short = (v) => (v >= 1000 ? (v / 1000) + 'K' : String(v));
    const played = done && s.result && s.result.played;
    const pEval = h ? this.evaluate(h.p) : null;
    const dEval = h ? this.evaluate(h.d) : null;
    const need = s.ante * 2 + (s.pp ? s.ante : 0);
    const cantDeal = need > s.balance;
    const cats = [['pair', 'Pair', '1:1'], ['flush', 'Flush', '4:1'], ['straight', 'Straight', '6:1'], ['trips', 'Trips', '30:1'], ['sf', 'Str. flush', '40:1']];
    const dQual = dEval ? (dEval.cat > 0 || dEval.score[1] >= 12) : false;
    return {
      showHelp: !!this.state.help,
      openHelp: () => this.setState({ help: true }),
      closeHelp: () => this.setState({ help: false }),
      balance: s.balance.toLocaleString('en-GB'),
      ante: s.ante.toLocaleString('en-GB'),
      betting: betting,
      deciding: deciding,
      done: done,
      dealerCards: done && h ? h.d.map((c) => this.cardView(c)) : [this.backView(), this.backView(), this.backView()],
      playerCards: !betting && h ? h.p.map((c) => this.cardView(c)) : [this.backView(), this.backView(), this.backView()],
      showDealerHand: done,
      dealerHand: dEval ? dEval.name + (dQual ? '' : ', no play') : '',
      playerHand: betting || !pEval ? 'Place your bets' : pEval.name,
      playerPillBg: betting ? 'rgba(0,0,0,0.35)' : '#FFFFFF',
      playerPillFg: betting ? '#FFFFFF' : '#141414',
      pays: cats.map((c) => {
        const hit = !betting && pEval && pEval.key === c[0] && s.pp;
        return { label: c[1], pay: c[2], bg: hit ? '#FFC93C' : 'transparent', fg: hit ? '#1A1405' : '#FFFFFF' };
      }),
      spots: [
        { label: 'Pair Plus', has: s.pp, amount: short(s.ante), chip: chipColour[s.ante] },
        { label: 'Ante', has: true, amount: short(s.ante), chip: chipColour[s.ante] },
        { label: 'Play', has: !!played, amount: short(s.ante), chip: chipColour[s.ante] }
      ],
      antes: [10, 50, 100, 500, 1000].map((v) => ({
        label: short(v), aria: v.toLocaleString('en-GB'), cls: chipColour[v], on: s.ante === v,
        ring: s.ante === v ? '3px solid #FFC93C' : '0 solid transparent',
        opacity: v * (s.pp ? 3 : 2) > s.balance ? 0.35 : 1,
        pick: () => { if (this.state.phase !== 'decide') this.setState({ ante: v, phase: this.state.phase === 'done' ? 'bet' : this.state.phase, result: this.state.phase === 'done' ? null : this.state.result, hand: this.state.phase === 'done' ? null : this.state.hand }); }
      })),
      pairPlus: {
        on: s.pp,
        track: s.pp ? '#D99A12' : '#5A4630',
        side: s.pp ? 'flex-end' : 'flex-start',
        toggle: () => { if (this.state.phase !== 'decide') this.setState({ pp: !this.state.pp }); }
      },
      cantDeal: cantDeal,
      broke: betting && s.balance < 20,
      notice: s.notice || '',
      restockText: typeof APP !== 'undefined' && APP.restockText ? APP.restockText() : 'Free chips every 5 hours',
      dealBg: cantDeal ? '#5A4630' : 'linear-gradient(180deg, #FFE58A, #FFC93C 45%, #E09A0B)',
      dealFg: cantDeal ? '#D2BC92' : '#2A1600',
      dealNote: cantDeal ? 'Not enough chips for this bet' : 'On the table: ' + (s.ante + (s.pp ? s.ante : 0)).toLocaleString('en-GB'),
      resultTitle: s.result ? s.result.title : '',
      resultParts: s.result ? s.result.parts.map((t) => ({ text: t })) : [],
      resultBg: s.result && s.result.net > 0 ? '#FFC93C' : '#FFF4DC',
      deal: () => {
        const st = this.state;
        if (st.phase !== 'bet') return;
        const needNow = st.ante * 2 + (st.pp ? st.ante : 0);
        if (needNow > st.balance) { this.setState({ notice: 'Not enough chips for this bet' }); return; }
        this.ask(needNow, st.balance, () => {
          const now = this.state;
          if (now.phase !== 'bet' || now.ante * 2 + (now.pp ? now.ante : 0) > now.balance) return;
          const deck = this.shuffled(1);
          const hand = { p: [deck[0], deck[2], deck[4]], d: [deck[1], deck[3], deck[5]] };
          this.setState({ phase: 'decide', hand: hand, result: null, notice: '', balance: now.balance - now.ante - (now.pp ? now.ante : 0) });
        });
      },
      fold: () => this.settle(false),
      play: () => this.settle(true),
      again: () => this.setState({ phase: 'bet', result: null, hand: null })
    };
  }
}

return Component;
} };
