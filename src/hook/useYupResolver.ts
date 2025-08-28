export const useYupResolver = (schema: any, getFieldsValue?: () => any): any => {
  return {
    async validator({ field }: any, value: any) {
      if (!getFieldsValue) {
        await schema.validateSyncAt(field, { [field]: value });
      } else {
        await schema.validateSyncAt(field, getFieldsValue());
      }
    },
  };
};