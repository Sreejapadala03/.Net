class StartApplication {
    paymentProcess() {
        console.log("Payment process logic present to send and receive payments");
    }
    postStatus() {
        console.log("User posts videos and audios as status");
    }
    calling() {
        console.log("User calling");
    }
    receive() {
        console.log("User receiving");
    }
    liveLocationShare(x, y) {
        return [x, y];
    }
    currentocationShare(x, y) {
        return [x, y];
    }
    run() {
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receive();
        let currentLocation = this.currentocationShare(522.12, 5467.32);
        console.log("Current Location:", currentLocation);
        let liveLocation = this.liveLocationShare(4456.45, 6675.78);
        console.log("Live Location:", liveLocation);
    }
}
let r1 = new StartApplication();
r1.run();
export {};
