import { TaxExemptionNotice } from "./TaxExemptionNotice";
import { ServiceFilterNotice } from "./ServiceFilterNotice";
import { PricingParametersNotice } from "./PricingParametersNotice";
import { PriceVarianceNotice } from "./PriceVarianceNotice";
import { PaymentRulesNotice } from "./PaymentRulesNotice";
import { InventoryGuaranteeNotif } from "./InventoryGuaranteeNotif";

/**
 * Notice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Notice {
    /** TaxExemptionNotice */
    TaxExemptionNotice?: TaxExemptionNotice;
    /** ServiceFilterNotice */
    ServiceFilterNotice?: ServiceFilterNotice;
    /** PricingParametersNotice */
    PricingParametersNotice?: PricingParametersNotice;
    /** PriceVarianceNotice */
    PriceVarianceNotice?: PriceVarianceNotice;
    /** PaymentRulesNotice */
    PaymentRulesNotice?: PaymentRulesNotice;
    /** InventoryGuaranteeNotif */
    InventoryGuaranteeNotif?: InventoryGuaranteeNotif;
}
