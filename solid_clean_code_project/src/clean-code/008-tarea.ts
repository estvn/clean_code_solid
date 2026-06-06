(()=>{

    //* Aplicar el principio de responsabilidad única
    //* Priorizar la composición frente a la herencia

    type HtmlType = 'input'|'select'|'textarea'|'radio';
   
    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType,
        ) {}
    }

    class InputAttributes{
        constructor(
            public value: string,
            public placeholder: string,
            id: string,
        ) {}
    }

    class InputEvents{
        constructor( value: string, placeholder: string, id: string ) {}

        setFocus() {};
        getValue() {};
        isActive() {};
        removeValue() {};
    }


    //? Idea para la nueva clase InputElement

    class InputElement {
        public htmlElement: HtmlElement;
        public inputAttributes: InputAttributes
        public inputEvents: InputEvents;

        constructor(
            id: string,
            value: string,
            placeholder: string,
        ) {
            this.htmlElement = new HtmlElement(id, 'input');
            this.inputAttributes = new InputAttributes(value, placeholder, id);
            this.inputEvents = new InputEvents(value, placeholder, id);
        }
    }

    const nameField = new InputElement('txtName', 'Fernando', 'Enter first name');

    console.log({ nameField });    

})()