import { VatRateAndAmount } from "./VatRateAndAmount";
import { SourceLevel } from "./SourceLevel";

/**
 * vatPropertiesGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface VatPropertiesGroup {
    /** vatRateAndAmount */
    vatRateAndAmount?: VatRateAndAmount;
    /** fareFiling */
    fareFiling?: SourceLevel;
}
