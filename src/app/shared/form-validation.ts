import { AbstractControl, ValidationErrors } from "@angular/forms";

export class FormValidations {
    static equalTo(otherField: string): ValidationErrors {
        return (control: AbstractControl) => {
            const fieldValue = control.value;
            const otherFieldValue = control.root.get(otherField)?.value;

            if(fieldValue != otherFieldValue) {
                return { equalTo: true };
            }

            return null;
        };
    }
}