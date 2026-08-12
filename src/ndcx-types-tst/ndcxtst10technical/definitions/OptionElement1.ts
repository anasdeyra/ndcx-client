import { OptionElementInfo } from "./OptionElementInfo";
import { IndividualSecurity } from "./IndividualSecurity";

/**
 * optionElement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OptionElement1 {
    /** optionElementInfo */
    optionElementInfo?: OptionElementInfo;
    /** individualSecurity[] */
    individualSecurity?: Array<IndividualSecurity>;
}
