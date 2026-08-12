import { Associations3 } from "./Associations3";

/** AppliedFilter */
export interface AppliedFilter {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    GroupCode?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    SubGroupCode?: Array<string>;
    /** Associations */
    Associations?: Associations3;
}
