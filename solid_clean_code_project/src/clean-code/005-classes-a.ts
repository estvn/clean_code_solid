(() => {

    type Gender = 'M' | 'F';

    class Person {
        constructor(
            public name: string,
            public gender: Gender,
            public birthdate: Date
        ) {}
    }

    class User extends Person {

        constructor(
            public email: string,
            public role: string,
            private lastAccess: Date,
            name: string,
            gender: Gender,
            birthdate: Date
        ) {
            super(name, gender, birthdate);
        }

        checkCredentials() {
            return true;
        }
    }

    class UserSettings extends User {
        constructor(
            public workingDirectory: string,
            public lastOpenFolder: string,
            email: string,
            role: string,
            lastAccess: Date,
            name: string,
            gender: Gender
        ) {
            super(email, role, lastAccess, name, gender, new Date('1990-01-01'));
        }
    }

    const userSettings = new UserSettings(
        '/home/juan',
        '/home/juan/documents',
        'juan@example.com',
        'Admin',
        new Date(),
        'Juan',
        'M'
    );

    const person = new Person('Juan', 'M', new Date('1990-01-01'));
    console.log({ person });
    console.log('Name:', person.name);

})