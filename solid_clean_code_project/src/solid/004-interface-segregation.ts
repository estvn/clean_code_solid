
// principle of segregation states that a class 
// should not be forced to implement interfaces it does not use.

interface Bird {
    eat(): void;
    run(): void;
}

interface FlyingBird extends Bird {
    fly(): void;
}

interface SwimmingBird extends Bird {
    swim(): void;
}


class Tucan implements Bird, FlyingBird {

    fly(): void {
        console.log('Tucan is flying');
    }

    eat(): void {
        console.log('Tucan is eating');
    }

    run(): void {
        console.log('Tucan is running');
    }
}

class Penguin implements Bird, SwimmingBird {

    eat(): void {
        console.log('Penguin is eating');
    }

    swim(): void {
        console.log('Penguin is swimming');
    }

    run(): void {
        console.log('Penguin is running');
    }
}

class Ostrich implements Bird{

    eat(): void {
        console.log('Ostrich is eating');
    }

    run(): void {
        console.log('Ostrich is running');
    }
}