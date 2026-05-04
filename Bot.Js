const mineflayer = require('mineflayer')
const express = require('express')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'youthsmps.minefort.com',
    port: 25565,
    username: 'AFK_Bot'
  })

  bot.on('spawn', () => {
    console.log('Bot joined')

    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('end', () => {
    console.log('Disconnected, reconnecting...')
    setTimeout(createBot, 5000)
  })
}

createBot()

// Web server for uptime
const app = express()
app.get('/', (req, res) => res.send('Bot is alive'))
app.listen(3000, () => console.log('Web server running'))
