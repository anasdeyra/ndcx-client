import { Oversale } from "./Oversale";

/**
 * yieldData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface YieldData {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    scheduleChange?: string;
    /** oversale */
    oversale?: Oversale;
}
