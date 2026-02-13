import { Empty, Table, Checkbox, Dropdown } from 'antd'
import type { TableProps, ColumnType } from 'antd/es/table'
import { Resizable } from 'react-resizable'
import type { ResizeCallbackData } from 'react-resizable'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core'
import { SortableContext, useSortable, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { SettingOutlined } from '@ant-design/icons'
import React, { useState, useMemo } from 'react'
import 'react-resizable/css/styles.css'
import './ant-table.css'

type AnyRecord = Record<string, any>

interface AntTableProps<T extends AnyRecord> extends TableProps<T> {
  columns: ColumnType<T>[]
  nonDraggableKeys?: string[]
  nonHideableKeys?: string[]
}

interface HeaderCellProps extends React.HTMLAttributes<HTMLTableCellElement> {
  id: string
  width?: number
  onResize?: (e: React.SyntheticEvent, data: ResizeCallbackData) => void
  isSettingColumn?: boolean
  isDragDisabled?: boolean
}

const DragHandle = ({ listeners, attributes }: any) => (
  <span
    {...listeners}
    {...attributes}
    onClick={(e) => e.stopPropagation()}
    style={{
      cursor: 'grab',
      paddingRight: 6,
      color: '#9ca3af',
      display: 'inline-flex',
      alignItems: 'center',
      userSelect: 'none',
      width: 16,
      flexShrink: 0
    }}
  >
    ⠿
  </span>
)

const DraggableResizableHeaderCell = (props: HeaderCellProps) => {
  const { id, width, onResize, children, isSettingColumn, isDragDisabled, ...restProps } = props

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: isSettingColumn || isDragDisabled
  })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  }

  const content = (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%', overflow: 'hidden' }}>
      {!isSettingColumn && !isDragDisabled ? (
        <DragHandle listeners={listeners} attributes={attributes} />
      ) : (
        <span style={{ width: 16, flexShrink: 0 }} />
      )}
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{children}</span>
    </div>
  )

  if (!width || !onResize || isSettingColumn) {
    return (
      <th ref={setNodeRef} style={style} {...restProps}>
        {content}
      </th>
    )
  }

  return (
    <Resizable
      width={width}
      height={0}
      handle={<span className='react-resizable-handle' onClick={(e) => e.stopPropagation()} />}
      onResize={onResize}
      draggableOpts={{ enableUserSelectHack: false }}
    >
      <th ref={setNodeRef} style={style} {...restProps}>
        {content}
      </th>
    </Resizable>
  )
}

const DraggingHeader = ({ title }: { title: React.ReactNode }) => (
  <div
    style={{
      padding: '6px 12px',
      background: '#495470',
      color: '#ffffff',
      borderRadius: 6,
      boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
      whiteSpace: 'nowrap',
      fontWeight: 600
    }}
  >
    {title}
  </div>
)

const ColumnSelector = ({
  columns,
  visibleKeys,
  nonHideableKeys,
  onChange
}: {
  columns: ColumnType<any>[]
  visibleKeys: string[]
  nonHideableKeys: string[]
  onChange: (keys: string[]) => void
}) => (
  <div
    style={{
      width: 240,
      maxHeight: 320,
      overflowY: 'auto',
      padding: 12,
      borderRadius: 10,
      background: '#ffffff',
      boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
    }}
    className='column-selector-panel'
  >
    {columns.map((col) => {
      const key = String(col.key)
      const disabled = nonHideableKeys.includes(key)
      const checked = visibleKeys.includes(key)

      return (
        <div
          key={key}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '2px 4px',
            borderRadius: 4,
            cursor: disabled ? 'not-allowed' : 'pointer'
          }}
        >
          <Checkbox
            disabled={disabled}
            checked={checked}
            style={{ fontSize: 12 }}
            onChange={(e) => onChange(e.target.checked ? [...visibleKeys, key] : visibleKeys.filter((k) => k !== key))}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: disabled ? '#9ca3af' : '#374151'
              }}
            >
              {col.title as React.ReactNode}
            </span>
          </Checkbox>
        </div>
      )
    })}
  </div>
)

const SETTING_COLUMN_KEY = '__setting__'

const AntTable = <T extends AnyRecord>({
  columns,
  nonDraggableKeys = [],
  nonHideableKeys = [],
  ...rest
}: AntTableProps<T>) => {
  const [tableColumns, setTableColumns] = useState(columns)
  const [visibleColumnKeys, setVisibleColumnKeys] = useState(columns.map((c) => String(c.key)))
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))

  const handleResize =
    (key: string) =>
    (_: React.SyntheticEvent, { size }: ResizeCallbackData) => {
      setTableColumns((prev) => {
        const index = prev.findIndex((c) => c.key === key)
        if (index === -1) return prev
        const next = [...prev]
        next[index] = { ...next[index], width: size.width }
        return next
      })
    }

  const handleDragEnd = (event: any) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setTableColumns((prev) => {
        const oldIndex = prev.findIndex((c) => c.key === active.id)
        const newIndex = prev.findIndex((c) => c.key === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
    setActiveId(null)
  }

  const visibleColumns = useMemo(
    () => tableColumns.filter((c) => visibleColumnKeys.includes(String(c.key))),
    [tableColumns, visibleColumnKeys]
  )

  const draggableKeys = visibleColumns.map((c) => c.key as string).filter((k) => !nonDraggableKeys.includes(k))

  const settingColumn: ColumnType<T> = {
    key: SETTING_COLUMN_KEY,
    width: 48,
    align: 'center',
    title: (
      <Dropdown
        placement='bottom'
        trigger={['click']}
        dropdownRender={() => (
          <ColumnSelector
            columns={tableColumns}
            visibleKeys={visibleColumnKeys}
            nonHideableKeys={[...nonHideableKeys, SETTING_COLUMN_KEY]}
            onChange={setVisibleColumnKeys}
          />
        )}
      >
        <SettingOutlined
          style={{
            cursor: 'pointer',
            fontSize: 16,
            color: '#fff'
          }}
        />
      </Dropdown>
    ),
    render: () => null
  }

  const finalColumns = [...visibleColumns, settingColumn]

  const mergedColumns = finalColumns.map((col) => {
    const isSettingCol = col.key === SETTING_COLUMN_KEY
    return {
      ...col,
      onHeaderCell: () => ({
        id: col.key as string,
        width: col.width,
        onResize: isSettingCol ? undefined : handleResize(col.key as string),
        isSettingColumn: isSettingCol,
        isDragDisabled: nonDraggableKeys.includes(String(col.key))
      })
    }
  })

  const { expandable, ...tableRest } = rest

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={(e) => setActiveId(e.active.id as string)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <SortableContext items={draggableKeys} strategy={horizontalListSortingStrategy}>
        <Table<T>
          {...tableRest}
          expandable={expandable}
          className='table-common'
          columns={mergedColumns}
          rowKey='key'
          components={{ header: { cell: DraggableResizableHeaderCell } }}
          locale={{ emptyText: <Empty description='No data' /> }}
        />
      </SortableContext>
      <DragOverlay>
        {activeId ? (
          <DraggingHeader title={tableColumns.find((c) => c.key === activeId)?.title as React.ReactNode} />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

export default AntTable
