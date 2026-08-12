import { CollectionPointTax8 } from "./CollectionPointTax8";
import { Country13 } from "./Country13";
import { CountrySubDivision9 } from "./CountrySubDivision9";
import { CurConversion8 } from "./CurConversion8";

/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Tax26 {
    /** xs:decimal */
    Amount?: number;
    /** TaxCodeType|TaxCodeContentType */
    TaxCode?: string;
    /** TaxTypeCodeType|TaxTypeContentType */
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
    CollectionPointTax?: Array<CollectionPointTax8>;
    /** Country */
    Country?: Country13;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision9;
    /** CurConversion */
    CurConversion?: CurConversion8;
}
