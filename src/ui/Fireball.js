import Phaser from "phaser"
export default class Fireball extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);
        this.setScale(2);
    }
    fire(x, y, isPlayerFlipped) {
        this.setPosition(x, y);
        this.setActive(true);
        this.setVisible(true);

        this.flipX = isPlayerFlipped;

        if (!isPlayerFlipped) {
            this.setVelocityX(400)
        } else {
            this.setVelocityX(-400)
        }
    }
    die() {
        this.destroy()
    }
    update(time) {
        this.setVelocityY(0)

        if (this.x > 810 || this.x < -10) {
            this.die()
        }
    }
}