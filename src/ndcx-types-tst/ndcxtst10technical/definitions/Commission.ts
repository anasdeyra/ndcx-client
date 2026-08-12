import { CommissionInfo } from "./CommissionInfo";
import { OldCommission } from "./OldCommission";

/**
 * commission
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Commission {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    indicator?: string;
    /** commissionInfo */
    commissionInfo?: CommissionInfo;
    /** oldCommission */
    oldCommission?: OldCommission;
    /** NumericDecimal_Length1To10|xs:decimal */
    manualCapping?: number;
}
