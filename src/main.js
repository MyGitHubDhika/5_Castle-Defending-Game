import Phaser from 'phaser'

import CastleDefendingScene from './scenes/CastleDefendingScene.js'
import StartScene from './scenes/StartScene.js'
import GameOverScene from './scenes/GameOverScene.js'

const config = {
	type: Phaser.AUTO,
	parent: 'app',
	width: 800,
	height: 400,
	physics: {
		default: 'arcade',
		arcade: {
			gravity: { y: 300 },
			debug: false,
		},
	},
	scene: [StartScene, CastleDefendingScene, GameOverScene],
}

export default new Phaser.Game(config)
