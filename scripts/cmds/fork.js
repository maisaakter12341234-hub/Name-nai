module.exports = {
  config: {
    name: "fork",
    version: "2.3",
    author: "N1SA9",
    countDown: 5,
    role: 0,
    shortDescription: "Send repo with image",
    longDescription: "Send repo info with image",
    category: "info",
  },

  onStart: async function () {}, // ✅ must থাকতেই হবে

  onChat: async function ({ event, message }) {
    const text = event.body?.toLowerCase().trim();

    if (text !== "fork" && text !== "repo") return;

    try {
      const imgURL = "https://files.catbox.moe/rllflo.png";
      const attachment = await global.utils.getStreamFromURL(imgURL);

      return message.reply({
        body: `🚀 𝗡𝗔𝗗𝗨 𝗫 𝗕𝗢𝗧 𝗩𝟵𝟵 𝗥𝗘𝗣𝗢

🔗 Fork Here:
https://github.com/maisaakter12341234-hub/Name-nai.git

— Cexy Nadu→⸙`,
        attachment
      });

    } catch (err) {
      console.log(err);
      message.reply("❌ Image load failed!");
    }
  },
};
