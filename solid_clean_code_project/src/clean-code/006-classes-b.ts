(() => {

    type Gender = 'M' | 'F';

    interface PersonProps {
        name: string;
        gender: Gender
        birthdate: Date;
    }

    class Person {

        // si en el constructor se reciben muchas propiedades, es mejor recibir un objeto con las propiedades
        // en lugar de recibir cada propiedad por separado, esto hace que el código sea más legible y fácil de mantener
        public name: string;
        public gender: Gender
        public birthdate: Date;

        constructor({ name, gender, birthdate }: PersonProps) {
            this.name = name;
            this.gender = gender;
            this.birthdate = birthdate;
        }
    }

    interface UserProps extends PersonProps {
        email: string;
        role: string;
        lastAccess: Date;
    }

    class User extends Person {

        public email: string;
        public role: string;
        private lastAccess: Date;

        constructor({ email, role, lastAccess, ...personProps }: UserProps) {
            super(personProps);
            this.email = email;
            this.role = role;
            this.lastAccess = lastAccess;
        }

        checkCredentials() {
            return true;
        }
    }

    interface UserSettingsProps extends UserProps {
        workingDirectory: string;
        lastOpenFolder: string;
    }

    class UserSettings extends User {

        public workingDirectory: string;
        public lastOpenFolder: string;

        constructor({ workingDirectory, lastOpenFolder, ...userProps }: UserSettingsProps) {
            super(userProps);
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder = lastOpenFolder;
        }
    }


    const userSettings = new UserSettings(
        {
            workingDirectory: '/home/juan',
            lastOpenFolder: '/home/juan/documents',
            email: 'juan@example.com',
            role: 'Admin',
            lastAccess: new Date(),
            name: 'Juan',
            gender: 'M',
            birthdate: new Date('1990-01-01')
        }
    );

    console.log({ userSettings });


})