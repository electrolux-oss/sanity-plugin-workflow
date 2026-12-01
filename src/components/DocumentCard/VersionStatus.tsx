import { Box, Text } from '@sanity/ui'
import { Tooltip } from '@sanity/ui/tooltip'
import type { ComponentType, CSSProperties } from 'react'
import { RelativeTime, TextWithTone } from 'sanity'

import { STATUS_ICON_STYLE, STATUS_ICON_WRAPPER_STYLE } from './statusIconStyle'

type VersionStatusProps = {
  updatedAt: string | null | undefined
  icon: ComponentType<{ style?: CSSProperties }>
  tone: 'caution' | 'positive'
  label: string
  missingLabel: string
}

export function VersionStatus(props: VersionStatusProps) {
  const { updatedAt, icon: Icon, tone, label, missingLabel } = props

  return (
    <Tooltip
      portal
      content={
        <Box padding={2}>
          <Text size={1}>
            {updatedAt ? (
              <>
                {label} <RelativeTime time={updatedAt} />
              </>
            ) : (
              missingLabel
            )}
          </Text>
        </Box>
      }
    >
      <TextWithTone
        tone={tone}
        dimmed={!updatedAt}
        muted={!updatedAt}
        size={1}
        style={STATUS_ICON_WRAPPER_STYLE}
      >
        <Icon style={STATUS_ICON_STYLE} />
      </TextWithTone>
    </Tooltip>
  )
}
