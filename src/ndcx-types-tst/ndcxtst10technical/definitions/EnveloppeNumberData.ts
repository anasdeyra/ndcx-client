import { SequenceDetails1 } from "./SequenceDetails1";

/**
 * enveloppeNumberData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface EnveloppeNumberData {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    actionRequest?: string;
    /** sequenceDetails */
    sequenceDetails?: SequenceDetails1;
}
