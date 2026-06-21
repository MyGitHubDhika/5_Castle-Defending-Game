import Phaser from "phaser";

export default class StartScene extends Phaser.Scene {
    constructor() {
        super("start-scene");
    }

    init() {
        this.gameHalfWidth = this.game.scale.width / 2;
        this.gameHalfHeight = this.game.scale.height / 2;

        this.startButton = undefined;
    }

    preload() {
        this.load.image("cave", "images/background/cave/merged-full-background.png");
        this.load.image("icon-title", "images/ui/icons/title-icon.png");

        this.load.image("button-start", "images/ui/buttons/start-btn.png");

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

        this.add.image(100, 300, "player-icon")
        .setScale(1.5)
        .setAngle(-15);
        this.add.image(700, 300, "warrior-icon")
        .setFlipX(true)
        .setAngle(15);
        this.add.image(710, 250, "lancer-icon")
        .setFlipX(true)
        .setAngle(15);

        this.add.image(this.gameHalfWidth, this.gameHalfHeight - 35, "icon-title")
        .setScale(0.25);

        this.startButton = this.add.image(this.gameHalfWidth, this.gameHalfHeight + 140, "button-start")
        .setScale(0.25)
        .setInteractive();

        this.startButton.once("pointerup", () => {
            this.scene.start("castle-defending-scene")
        })
    }
}