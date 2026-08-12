import { ApplicationError } from "./ApplicationError";
import { ErrorMessageText } from "./ErrorMessageText";

/** errorMessage */
export interface ErrorMessage {
    /** applicationError */
    applicationError?: ApplicationError;
    /** errorMessageText */
    errorMessageText?: ErrorMessageText;
}
