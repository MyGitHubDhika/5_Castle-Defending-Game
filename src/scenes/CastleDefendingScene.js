import Phaser from "phaser";
import Fireball from "../ui/Fireball";

export default class CastleDefendingScene extends Phaser.Scene {
    constructor() {
        super('castle-defending-scene')
    }

    init() {
        // this.buttonPause = undefined;
        // this.buttonReplay = undefined;
        // this.buttonSpeedup = undefined;
        // this.buttonSpeeddown = undefined;

        this.gameWidth = this.game.scale.width;
        this.gameHalfWidth = this.gameWidth / 2;
        this.gameHeight = this.game.scale.height;
        this.gameHalfHeight = this.gameHeight / 2;

        this.terrain = undefined;

        this.castle = undefined;
        this.castleHealth = 500;
        this.castleHealthLabel = undefined;

        this.keys = undefined;
        this.player = undefined;

        this.fireball = undefined;
        this.lastFired = 10;

        this.score = 0;
        this.scoreLabel = undefined;

        // ~~~ ENEMY SPECIFICATION ~~~

        this.numOfEnemies = 0;
        this.maxEnemies = 20;

        // ~ Warrior ~
        this.warriorLastSpawned = 0;
        this.enemyWarrior = {
            //Run sprite
            "sprite": "warrior-run",
            "numOfFrames": 6,
            "animsFrameRate": 7,

            //Attack sprite
            "sprite2": "warrior-attack",
            "numOfFrames2": 4,
            "animsFrameRate2": 7,

            "velocity": 50,
            "health": 100,

            "positionY": 200,
            "hitboxSizeX": 80,
            "hitboxSizeY": 70,
        }

        // ~ Lancer ~
        this.lancerLastSpawned = 0
        this.enemyLancer = {
            //Run sprite
            "sprite": "lancer-run",
            "numOfFrames": 5,
            "animsFrameRate": 10,

            //Attack sprite
            "sprite2": "lancer-attack",
            "numOfFrames2": 3,
            "animsFrameRate2": 7,

            "velocity": 100,
            "health": 50,

            "positionY": 200,
            "hitboxSizeX": 80,
            "hitboxSizeY": 70,
        }

        // ~ Bee ~
        this.beeLastSpawned = 0;
        this.enemyBee = {
            //Run sprite
            "sprite": "bee-fly",
            "numOfFrames": 4,
            "animsFrameRate": 14,

            //Attack sprite
            "sprite2": "bee-attack",
            "numOfFrames2": 4,
            "animsFrameRate2": 7,

            "velocity": 75,
            "health": 30,

            "positionY": 200,
            "hitboxSizeX": 20,
            "hitboxSizeY": 50,
        }
    }

    preload() {
        // ~~~ TERRAIN AND BACKGROUNDS ~~~
        this.load.image("sky-background", "images/background/sky-background.png");
        this.load.image("terrain", "images/background/terrain.png");

        this.load.image("cloud-large1", "images/background/clouds/cloud1.png");
        this.load.image("cloud-large2", "images/background/clouds/cloud3.png");
        this.load.image("cloud-small1", "images/background/clouds/cloud2.png");
        this.load.image("cloud-small2", "images/background/clouds/cloud4.png");

        // ~~~ PHYSICS STATIC OBJECT ~~~
        this.load.image("castle", "images/castle.png");

        // ~~~ PLAYER ANIMATIONS ~~~
        this.load.spritesheet("player-idle", "images/player/sprites/player-idle.png", {
            frameHeight: 192,
            frameWidth: 192,
        });
        this.load.spritesheet("player-run", "images/player/sprites/player-run.png", {
            frameHeight: 192,
            frameWidth: 192,
        });

        this.load.image("fireball", "images/player/fireball.png");

        // ~~~ ENEMIES ANIMATIONS ~~~
        // ~ Warrior ~
        this.load.spritesheet("warrior-run", "images/enemies/warrior/warrior-run.png", {
            frameWidth: 192,
            frameHeight: 192,
        })
        this.load.spritesheet("warrior-attack", "images/enemies/warrior/warrior-attack.png", {
            frameHeight: 192,
            frameWidth: 192,
        })

        // ~ Lancer ~
        this.load.spritesheet("lancer-run", "images/enemies/lancer/lancer-run.png", {
            frameWidth: 320,
            frameHeight: 320,
        })
        this.load.spritesheet("lancer-attack", "images/enemies/lancer/lancer-attack.png", {
            frameWidth: 320,
            frameHeight: 320,
        })

        // ~ Bee ~
        this.load.spritesheet("bee-fly", "images/enemies/bee/bee-fly.png", {
            frameWidth: 64,
            frameHeight: 64,
        })
        this.load.spritesheet("bee-attack", "images/enemies/bee/bee-attack.png", {
            frameWidth: 64,
            frameHeight: 64,
        })

        // ~~~ EFFECTS ANIMATIONS ~~~
        this.load.spritesheet("explosion-castle", "images/_animations/anim-castle-explosion2.png", {
            frameWidth: 192,
            frameHeight: 192,
        })
        this.load.spritesheet("explosion-enemy", "images/enemies/_animations/anim-explosion2.png", {
            frameWidth: 192,
            frameHeight: 192,
        })
        this.load.spritesheet("dust-enemy", "images/enemies/_animations/anim-dust.png", {
            frameWidth: 64,
            frameHeight: 64,
        })

        // ~~~ SFX AND MUSICS ~~~
        this.load.audio("explosion-enemy", "sfx/explosion-enemy.wav");
        this.load.audio("fireball", "sfx/fireball.wav");

        this.load.audio("theme-bgm", "music/29 - Lament.ogg");
    }

    create() {
        // ~~~ TERRAIN AND BACKGROUNDS ~~~
        this.keys = this.input.keyboard;

        // @ts-ignore
        this.add.image(this.gameHalfWidth, this.gameHalfHeight + 30, "sky-background")
        .setScale(3.6);
        // @ts-ignore
        this.terrain = this.physics.add.staticSprite(this.gameHalfWidth, this.gameHalfHeight + 155, "terrain")
        .setDepth(1);

        this.add.image(200, 80, "cloud-large1")
        .setScale(0.75);
        this.add.image(600, 100, "cloud-large2")
        .setScale(0.75);
        this.add.image(350, 135, "cloud-small1")
        .setScale(0.5);
        this.add.image(575, 155, "cloud-small2")
        .setScale(0.5);

        // ~~~ PHYSICS STATIC OBJECT ~~~
        this.castle = this.physics.add.staticSprite(80, 157, "castle")
        .setScale(1)
        .setOffset(-80, 0)
        this.castleHealthLabel = this.add.text(25, 25, "Castle Health: ", {
            fontSize: "20px",
            fontFamily: "cursive",
            strokeThickness: 0.4,
            align: "center",
            color: "white",
            backgroundColor: "red",
            fixedWidth: 200,
        })

        // ~~~ PLAYER OBJECT ~~~
        // @ts-ignore
        this.player = this.physics.add.sprite(this.gameHalfWidth,this.gameHalfHeight, "player-idle")
        .setScale(0.75)
        .setOffset(0, -65)
        .setCollideWorldBounds(true);

        this.physics.add.collider(this.player, this.terrain);
        this.input.keyboard.enabled = true;

        this.fireball = this.physics.add.group({
            classType: Fireball,
            maxSize: 10,
            runChildUpdate: true,
        })

        // ~~~ BACKGROUND MUSICS ~~~
        this.sound.play("theme-bgm", {
            loop: true,
            volume: 0.5,
        })

        // ~~~ MISC and OTHERS ~~~
        this.createAnimations();

        // @ts-ignore
        this.scoreLabel = this.add.text(this.gameWidth - 145, 25, "Score: ", {
            fontSize: "20px",
            fontFamily: "cursive",
            align: "center",
            color: "white",
            backgroundColor: "black",
            fixedWidth: 120,
        })

        // ~~~ TESTING ~~~
        // this.addEnemy(this.enemyLancer, true, 0.7)
        // this.addEnemy(this.enemyWarrior, true, 0.8)
        // this.addEnemy(this.enemyBee, false, 1, true)
    }

    // @ts-ignore
    update(time) {
        // @ts-ignore
        if (this.castleHealth > 0) {
            // @ts-ignore
            this.castleHealthLabel.setText(`Castle Health: ${this.castleHealth}`);
        } else {
            // @ts-ignore
            this.castleHealthLabel.setText("Castle Health: 0");
        }

        // @ts-ignore
        this.scoreLabel.setText(`Score: ${this.score}`);

        // ~ Player Movement Key ~
        // @ts-ignore
        if (this.keys.addKey('d').isDown) {
            // @ts-ignore
            this.player.anims.play('player-run', true);
            // @ts-ignore
            this.player.setVelocityX(100);
            // @ts-ignore
            this.player.flipX = false;

        // @ts-ignore
        } else if (this.keys.addKey('a').isDown) {
            // @ts-ignore
            this.player.anims.play('player-run', true);
            // @ts-ignore
            this.player.setVelocityX(-100);
            // @ts-ignore
            this.player.flipX = true;

        } else {
            // @ts-ignore
            this.player.anims.play('player-idle', true);
            // @ts-ignore
            this.player.setVelocityX(0);

        }

        // @ts-ignore
        if (this.keys.addKey('space').isDown && this.player.body.touching.down) {
            // @ts-ignore
            this.player.setVelocityY(-250);
        }

        // @ts-ignore
        this.createFireball(this.player.x, this.player.y, this.player.flipX, time)

        // console.log(time)
        // console.log(this.warriorLastSpawned)

        // ~ Enemy Spawner ~
        if (time - this.warriorLastSpawned >= 5000) {
            // @ts-ignore
            this.addEnemy(this.enemyWarrior, true, 0.8);
            this.warriorLastSpawned = time;
        }

        if (time - this.lancerLastSpawned >= 12000) {
            // @ts-ignore
            this.addEnemy(this.enemyLancer, true, 0.7);
            this.lancerLastSpawned = time;
            // @ts-ignore
            this.time.delayedCall(1500, () => {this.addEnemy(this.enemyLancer, true, 0.7)});
        }

        if (time - this.beeLastSpawned >= 15000) {
            // @ts-ignore
            this.addEnemy(this.enemyBee, false, 1, true);
            this.beeLastSpawned = time;
            // @ts-ignore
            this.time.delayedCall(700, () => {this.addEnemy(this.enemyBee, false, 1, true)});
            // @ts-ignore
            this.time.delayedCall(1400, () => {this.addEnemy(this.enemyBee, false, 1, true)});
            // @ts-ignore
            this.time.delayedCall(2100, () => {this.addEnemy(this.enemyBee, false, 1, true)});
        }
    }

    /**
     * Handles the animations
     */
    createAnimations() {
        this.anims.create({
            key: "player-idle",
            frames: this.anims.generateFrameNumbers("player-idle", {start: 0, end: 7}),
            frameRate: 10,
            repeat: -1,
        })
        this.anims.create({
            key: "player-run",
            frames: this.anims.generateFrameNumbers("player-run", {start: 0, end: 5}),
            frameRate: 10,
            repeat: -1,
        })

        this.anims.create({
            key: "explode-castle",
            frames: this.anims.generateFrameNumbers("explosion-castle", {start: 0, end: 9}),
            frameRate: 7,
            repeat: 0,
            hideOnComplete: true
        })
        this.anims.create({
            key: "explode-enemy",
            frames: this.anims.generateFrameNumbers("explosion-enemy", {start: 0, end: 7}),
            frameRate: 7,
            repeat: 0,
            hideOnComplete: true
        })
        this.anims.create({
            key: "vanish-enemy",
            frames: this.anims.generateFrameNumbers("dust-enemy", {start: 0, end: 9}),
            frameRate: 7,
            repeat: 0,
            hideOnComplete: true
        })
    }

    /**
     * Creates a fireball which will be fired when the player pressed the enter button
     * @param {Number} playerX 
     * @param {Number} playerY 
     * @param {Boolean} isPlayerFlipped 
     * @param {Number} time 
     */
    createFireball(playerX, playerY, isPlayerFlipped, time) {
        // @ts-ignore
        if (this.keys.addKey("enter").isDown && time > this.lastFired) {
            // @ts-ignore
            const fireball = this.fireball.get(0, 0, "fireball")

            this.sound.play("fireball", {
                loop: false,
                volume: 0.5,
            })

            if (fireball) {
                fireball.fire(playerX, playerY, isPlayerFlipped)
                this.lastFired = time + 333
            }
        }
    }

    /**
     * Creates an enemy with its own specification
     * @param {Object} enemy
     * @param {Boolean} [flipSprite=false]
     * @param {number} [scaleSprite=1.0]
     * @param {boolean} [disableGravity=false] 
     */
    addEnemy(enemy, flipSprite = false, scaleSprite = 1.0, disableGravity = false) {
        // @ts-ignore
        let newEnemy = this.physics.add.sprite(this.game.scale.width + 10, enemy.positionY, enemy.sprite)
        .setScale(scaleSprite)
        // @ts-ignore
        .setSize(enemy.hitboxSizeX, enemy.hitboxSizeY)
        .setFlipX(flipSprite)
        // @ts-ignore
        .setVelocity(-enemy.velocity, 0);

        if (disableGravity) {
            newEnemy.body.allowGravity = false;
        }

        // @ts-ignore
        this.physics.add.collider(newEnemy, this.terrain);
        // @ts-ignore
        this.physics.add.overlap(this.fireball, newEnemy, this.isEnemyDamaged, null, this);
        // @ts-ignore
        this.physics.add.overlap(newEnemy, this.castle, this.isCastleDamaged, null, this);

        // @ts-ignore
        newEnemy.setData("health", enemy.health);
        // @ts-ignore
        newEnemy.setData("spriteAttack", enemy.sprite2);

        this.anims.create({
            // @ts-ignore
            key: `${enemy.sprite}`,
            // @ts-ignore
            frames: this.anims.generateFrameNumbers(enemy.sprite, {start: 0, end: enemy.numOfFrames - 1}),
            // @ts-ignore
            frameRate: enemy.animsFrameRate,
            repeat: -1,
        })
        this.anims.create({
            // @ts-ignore
            key: `${enemy.sprite2}`,
            // @ts-ignore
            frames: this.anims.generateFrameNumbers(enemy.sprite2, {start: 0, end: enemy.numOfFrames2 - 1}),
            // @ts-ignore
            frameRate: enemy.animsFrameRate2,
            repeat: 0,
        })

        // @ts-ignore
        newEnemy.anims.play(`${enemy.sprite}`, true);
    }

    /**
     * Checks if an enemy is damaged by player's fireball, after that negates the enemy's health
     * @param {*} enemy 
     * @param {*} fireball 
     */
    isEnemyDamaged(enemy, fireball) {
        fireball.destroy();

        let enemyHealth = enemy.getData("health");
        enemyHealth -= 15;

        let explosionFinished = false;
        if (enemyHealth <= 0 && !explosionFinished) {
            let explosionEnemy = this.add.sprite(enemy.x, enemy.y, "explosion-enemy")
            .setScale(1);
            explosionEnemy.anims.play("explode-enemy");

            enemy.destroy();

            // @ts-ignore
            this.score += 1

            this.sound.play("explosion-enemy", {
                loop: false,
            })
            explosionFinished = true;
        } else {
            enemy.setData("health", enemyHealth);
        }
    }

    /**
     * Checks if the castle is damages by an enemy, after that negates the castle's health
     * @param {*} enemy 
     * @param {*} castle 
     */
    isCastleDamaged(enemy, castle) {
        const enemySpriteAttack = enemy.getData("spriteAttack");

        enemy.setVelocityX(0);
        enemy.body.enable = false;

        enemy.anims.stop();
        enemy.anims.play(enemySpriteAttack, true)

        enemy.once(`animationcomplete-${enemySpriteAttack}`, () => {
            let dust_enemy = this.add.sprite(enemy.x, enemy.y, "dust-enemy");
            dust_enemy.anims.play("vanish-enemy");

            // @ts-ignore
            this.castleHealth -= enemy.getData("health");
                // @ts-ignore
                if (this.castleHealth <= 0) {
                    this.isCastleDestroyed(castle)
                }
            
                enemy.destroy();
        })
    }

    /**
     * Checks if castle health is less than zero
     * @param {*} castle 
     */
    isCastleDestroyed(castle) {
        this.input.keyboard.enabled = false;

        let explosion_castle = this.add.sprite(castle.x, castle.y + 50, "explosion-castle")
        .setScale(2);
        explosion_castle.anims.play("explode-castle");

        castle.destroy();

        this.time.delayedCall(3000, () => {
            this.sound.stopAll()
            this.scene.start("game-over-scene",  {score: this.score});
        })
    }
}