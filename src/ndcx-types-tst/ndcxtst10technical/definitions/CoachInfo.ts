import { CoachDetails } from "./CoachDetails";

/**
 * coachInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CoachInfo {
    /** coachDetails */
    coachDetails?: CoachDetails;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    equipmentCode?: string;
}
