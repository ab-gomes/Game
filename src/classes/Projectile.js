class Projectile {
    constructor(position, velocity) {
        this.position = position
        this.whidth = 2
        this.height = 20
        this.velocity = velocity
    }

    draw(ctx) {
        ctx.fillStyle = "red";
        ctx.fillRect(this.position.x, this.position.y, this.whidth, this.height);
    }

    update() {
        this.position.y += this.velocity;
    }
}


export default Projectile; 