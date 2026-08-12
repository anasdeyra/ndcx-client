import { BilateralProcessTimeLimit2 } from "./BilateralProcessTimeLimit2";
import { Desc5 } from "./Desc5";
import { ServiceDefinitionAssociation1 } from "./ServiceDefinitionAssociation1";
import { BookingInstructions1 } from "./BookingInstructions1";
import { Detail7 } from "./Detail7";

/**
 * ServiceDefinition
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ServiceDefinition1 {
    /** ID_Type|xs:token */
    ServiceDefinitionID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** NameType|xs:token */
    Name?: string;
    /** CodeType|xs:token */
    ServiceCode?: string;
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: string;
    /** DateTimeType|xs:dateTime */
    DepositTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    NamingTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    TicketingTimeLimitDateTime?: Date;
    /** BilateralProcessTimeLimit[] */
    BilateralProcessTimeLimit?: Array<BilateralProcessTimeLimit2>;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
    /** Description[] */
    Description?: Array<Desc5>;
    /** ServiceDefinitionAssociation */
    ServiceDefinitionAssociation?: ServiceDefinitionAssociation1;
    /** BookingInstructions */
    BookingInstructions?: BookingInstructions1;
    /** Detail */
    Detail?: Detail7;
}
