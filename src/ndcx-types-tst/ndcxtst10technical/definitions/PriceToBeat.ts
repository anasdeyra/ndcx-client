import { MoneyInfo } from "./MoneyInfo";
import { AdditionalMoneyInfo } from "./AdditionalMoneyInfo";

/**
 * priceToBeat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PriceToBeat {
    /** moneyInfo */
    moneyInfo?: MoneyInfo;
    /** additionalMoneyInfo[] */
    additionalMoneyInfo?: Array<AdditionalMoneyInfo>;
}
