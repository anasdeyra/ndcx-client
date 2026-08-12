import { Named } from "./Named";
import { Rules } from "./Rules";

/** Query */
export interface Query {
    /** Named */
    Named?: Named;
    /** Rules */
    Rules?: Rules;
}
