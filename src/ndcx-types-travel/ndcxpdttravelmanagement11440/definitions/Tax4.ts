import { CollectionPointTax1 } from "./CollectionPointTax1";
import { Country2 } from "./Country2";
import { CountrySubDivision2 } from "./CountrySubDivision2";
import { CurConversion1 } from "./CurConversion1";

/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Tax4 {
    /** xs:decimal */
    Amount?: number;
    /** TaxCodeType|TaxCodeContentType */
    TaxCode?: string;
    /** TaxTypeCodeType|TaxTypeCodeContentType */
    TaxTypeCode?: string;
    /** TaxQualifierCodeType|xs:token */
    QualifierCode?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** xs:decimal */
    FiledAmount?: number;
    /** TaxCodeType|TaxCodeContentType */
    FiledTaxCode?: string;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** IndType|xs:boolean */
    RefundInd?: boolean;
    /** CodeType|xs:token */
    AppTypeCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalTaxCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalFiledTaxCode?: string;
    /** CollectionPointTax[] */
    CollectionPointTax?: Array<CollectionPointTax1>;
    /** Country */
    Country?: Country2;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision2;
    /** CurConversion */
    CurConversion?: CurConversion1;
}
