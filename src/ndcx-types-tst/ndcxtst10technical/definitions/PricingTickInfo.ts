import { PricingTicketing } from "./PricingTicketing";
import { TicketingDate } from "./TicketingDate";
import { CompanyId } from "./CompanyId";
import { SellingPoint } from "./SellingPoint";
import { CorporateId } from "./CorporateId";

/**
 * pricingTickInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PricingTickInfo {
    /** pricingTicketing */
    pricingTicketing?: PricingTicketing;
    /** ticketingDate */
    ticketingDate?: TicketingDate;
    /** companyId */
    companyId?: CompanyId;
    /** sellingPoint */
    sellingPoint?: SellingPoint;
    /** ticketingPoint */
    ticketingPoint?: SellingPoint;
    /** journeyOriginPoint */
    journeyOriginPoint?: SellingPoint;
    /** corporateId */
    corporateId?: CorporateId;
}
