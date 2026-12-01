import { ErrorOutlineIcon } from '@sanity/icons/ErrorOutline'
import { WarningOutlineIcon } from '@sanity/icons/WarningOutline'
import { Box, Text } from '@sanity/ui'
import { Tooltip } from '@sanity/ui/tooltip'
import { TextWithTone } from 'sanity'
import type { ValidationMarker } from 'sanity'

import { STATUS_ICON_STYLE, STATUS_ICON_WRAPPER_STYLE } from './statusIconStyle'

type ValidationStatusProps = {
  validation: ValidationMarker[]
}

export function ValidationStatus(props: ValidationStatusProps) {
  const { validation } = props

  if (!validation.length) {
    return null
  }

  const hasError = validation.some(item => item.level === 'error')

  return (
    <Tooltip
      portal
      content={
        <Box padding={2}>
          <Text size={1}>
            {validation.length === 1
              ? `1 validation issue`
              : `${validation.length} validation issues`}
          </Text>
        </Box>
      }
    >
      <TextWithTone
        tone={hasError ? `critical` : `caution`}
        size={1}
        style={STATUS_ICON_WRAPPER_STYLE}
      >
        {hasError ? (
          <ErrorOutlineIcon style={STATUS_ICON_STYLE} />
        ) : (
          <WarningOutlineIcon style={STATUS_ICON_STYLE} />
        )}
      </TextWithTone>
    </Tooltip>
  )
}
