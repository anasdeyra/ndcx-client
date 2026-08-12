import { ApplicationError2 } from "./ApplicationError2";
import { AdditionalInfo1 } from "./AdditionalInfo1";

/** errorWarning */
export interface ErrorWarning {
    /** applicationError */
    applicationError?: ApplicationError2;
    /** errorFreeText */
    errorFreeText?: AdditionalInfo1;
}
