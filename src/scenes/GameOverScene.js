import Phaser from "phaser";

export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super("game-over-scene");
    }

    init(data) {
        this.gameHalfWidth = this.game.scale.width / 2;
        this.gameHalfHeight = this.game.scale.height / 2;

        this.buttonReplay = undefined;
        this.buttonMenu = undefined;

        this.score = data.score
        this.scoreLabel = undefined
    }

    preload() {
        this.load.image("cave", "images/background/cave/merged-full-background.png");
        this.load.image("icon-gameover", "images/ui/icons/gameover-icon.png");

        this.load.image("button-replay", "images/ui/buttons/replay-cartoony-btn.png");
        this.load.image("button-menu", "images/ui/buttons/menu-btn.png");

        this.load.image("player-icon", "images/ui/unit-icons/player-icon.png");
        this.load.image("warrior-icon", "images/ui/unit-icons/warrior-icon.png");
        this.load.image("lancer-icon", "images/ui/unit-icons/lancer-icon.png");
    }

    create() {
        let cave1 = this.add.image(0, this.gameHalfHeight, "cave").setScale(1.7);
        let cave2 = this.add.image(0, this.gameHalfHeight, "cave").setScale(1.7);
        let cave3 = this.add.image(0, this.gameHalfHeight, "cave").setScale(1.7);

        const caveWidth = cave1.width;

        cave1.setX(caveWidth / 2);
        cave2.setX(caveWidth + (caveWidth / 2));
        cave3.setX(2 * caveWidth + (caveWidth / 2))

        this.add.image(this.gameHalfWidth, this.gameHalfHeight - 70, "icon-gameover")
        .setScale(0.15);

        this.buttonReplay = this.add.image(this.gameHalfWidth - 72, this.gameHalfHeight + 112, 'button-replay')
        .setScale(0.3)
        .setInteractive();

        this.buttonReplay.once('pointerup', () => {
            this.scene.start("castle-defending-scene");
        })

        this.buttonMenu = this.add.image(this.gameHalfWidth + 50, this.gameHalfHeight + 110, "button-menu")
        .setScale(0.6)
        .setInteractive();

        this.buttonMenu.once('pointerup', () => {
            this.scene.start("start-scene");
        })

        this.scoreLabel = this.add.text(0, 215, `Final Score: ${this.score}`, {
            fontSize: "24px",
            fontFamily: "cursive",
            align: "center",
            color: "white",
            backgroundColor: "black",
            fixedWidth: 200,
        })

        this.scoreLabel.setX(this.gameHalfWidth - (this.scoreLabel.width / 2))

        this.add.image(100, this.gameHalfHeight + 25, "player-icon")
        .setScale(1.5)
        .setAngle(-15);
        this.add.image(700, this.gameHalfHeight + 25, "warrior-icon")
        .setFlipX(true)
        .setAngle(15);
        this.add.image(710, this.gameHalfHeight - 25, "lancer-icon")
        .setFlipX(true)
        .setAngle(15);
    }
}