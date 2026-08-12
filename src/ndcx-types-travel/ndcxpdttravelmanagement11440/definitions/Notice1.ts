import { TaxExemptionNotice1 } from "./TaxExemptionNotice1";
import { ServiceFilterNotice1 } from "./ServiceFilterNotice1";
import { PricingParametersNotice1 } from "./PricingParametersNotice1";
import { PriceVarianceNotice1 } from "./PriceVarianceNotice1";
import { PaymentRulesNotice1 } from "./PaymentRulesNotice1";
import { InventoryGuaranteeNotif1 } from "./InventoryGuaranteeNotif1";

/**
 * Notice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Notice1 {
    /** TaxExemptionNotice */
    TaxExemptionNotice?: TaxExemptionNotice1;
    /** ServiceFilterNotice */
    ServiceFilterNotice?: ServiceFilterNotice1;
    /** PricingParametersNotice */
    PricingParametersNotice?: PricingParametersNotice1;
    /** PriceVarianceNotice */
    PriceVarianceNotice?: PriceVarianceNotice1;
    /** PaymentRulesNotice */
    PaymentRulesNotice?: PaymentRulesNotice1;
    /** InventoryGuaranteeNotif */
    InventoryGuaranteeNotif?: InventoryGuaranteeNotif1;
}
