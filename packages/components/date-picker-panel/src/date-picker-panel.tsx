import { defineComponent, provide } from 'vue'
import dayjs from 'dayjs'
import { PICKER_BASE_INJECTION_KEY } from '@element-plus/components/time-picker'
import customParseFormat from 'dayjs/plugin/customParseFormat.js'
import advancedFormat from 'dayjs/plugin/advancedFormat.js'
import localeData from 'dayjs/plugin/localeData.js'
import weekOfYear from 'dayjs/plugin/weekOfYear.js'
import weekYear from 'dayjs/plugin/weekYear.js'
import dayOfYear from 'dayjs/plugin/dayOfYear.js'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter.js'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore.js'
import { useNamespace } from '@element-plus/hooks'
import { UPDATE_MODEL_EVENT } from '@element-plus/constants'
import { datePickerPanelProps } from './props/date-picker-panel'
import { ROOT_PICKER_INJECTION_KEY } from './constants'
import { getPanel } from './panel-utils'

dayjs.extend(localeData)
dayjs.extend(advancedFormat)
dayjs.extend(customParseFormat)
dayjs.extend(weekOfYear)
dayjs.extend(weekYear)
dayjs.extend(dayOfYear)
dayjs.extend(isSameOrAfter)
dayjs.extend(isSameOrBefore)

export default defineComponent({
  name: 'ElDatePickerPanel',
  install: null,
  props: datePickerPanelProps,
  emits: [UPDATE_MODEL_EVENT],
  setup(props, { slots }) {
    const ns = useNamespace('picker-panel')
    provide(ROOT_PICKER_INJECTION_KEY, {
      slots,
      pickerNs: ns,
    })
    provide(PICKER_BASE_INJECTION_KEY, {
      props,
    })

    //const onModelValueUpdated = (val: SingleOrRange<DateModelType> | null) => {
    //  emit(UPDATE_MODEL_EVENT, val)
    //}

    return () => {
      const Component = getPanel(props.type)
      // const format =
      //   props.format ??
      //   (DEFAULT_FORMATS_DATEPICKER[props.type] || DEFAULT_FORMATS_DATE)
      return (
        <Component
          {...props}
          //model-value={}
          //onUpdate:modelValue={onModelValueUpdated}
          //format={format}
        >
          {slots}
        </Component>
      )
    }
  },
})
