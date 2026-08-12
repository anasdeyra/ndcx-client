import { PrefLevel1 } from "./PrefLevel1";

/**
 * KeywordPreference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface KeywordPreference {
    /** TextType|xs:string */
    KeyText?: string;
    /** TextType|xs:string */
    ValueText?: string;
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
}
