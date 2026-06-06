(() => {

    // Aplicando el principio de responsabilidad única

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

    interface UserProps {
        email: string;
        role: string;
        lastAccess: Date;
    }

    class User {

        public email: string;
        public role: string;
        private lastAccess: Date;

        constructor({ email, role, lastAccess }: UserProps) {
            this.email = email;
            this.role = role;
            this.lastAccess = lastAccess;
        }

        checkCredentials() {
            return true;
        }
    }

    interface SettingsProps{
        workingDirectory: string;
        lastOpenFolder: string;
    }

    class Settings {

        public workingDirectory: string;
        public lastOpenFolder: string;

        constructor({ workingDirectory, lastOpenFolder }: SettingsProps) {
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder = lastOpenFolder;
        }
    }

    interface UserSettingsProps extends PersonProps, UserProps, SettingsProps {}

    // en lugar de aplicar herencia, se crea una clase que relaciona las clases que se necesitan.
    class UserSettings {

        public person: Person;
        public user: User;
        public settings: Settings;

        constructor({
            name, gender, birthdate,
            email, role, lastAccess,
            workingDirectory, lastOpenFolder
        }: UserSettingsProps) {
            this.person = new Person({ name, gender, birthdate });
            this.user = new User({ email, role, lastAccess });
            this.settings = new Settings({ workingDirectory, lastOpenFolder });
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