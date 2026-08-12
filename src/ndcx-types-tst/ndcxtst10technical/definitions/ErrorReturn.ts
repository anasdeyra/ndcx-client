import { ErrorDefinition } from "./ErrorDefinition";
import { ErrorText } from "./ErrorText";

/** errorReturn */
export interface ErrorReturn {
    /** errorDefinition */
    errorDefinition?: ErrorDefinition;
    /** errorText */
    errorText?: ErrorText;
}
