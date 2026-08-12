import { AcceptanceOrigin } from "./AcceptanceOrigin";
import { ApplicationType } from "./ApplicationType";

/** acceptanceChannel */
export interface AcceptanceChannel {
    /** acceptanceOrigin */
    acceptanceOrigin?: AcceptanceOrigin;
    /** applicationType */
    applicationType?: ApplicationType;
}
