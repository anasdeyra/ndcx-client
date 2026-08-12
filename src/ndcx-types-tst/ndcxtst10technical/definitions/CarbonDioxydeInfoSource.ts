import { FreeTextDetails3 } from "./FreeTextDetails3";

/**
 * carbonDioxydeInfoSource
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CarbonDioxydeInfoSource {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails3;
    /** AlphaNumericString_Length1To320|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
