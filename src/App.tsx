import React from 'react'
import dayjs from 'dayjs'
import { useQuery } from '@tanstack/react-query'
import { gql, request } from 'graphql-request'

const query = gql`
  {
    valueStoreds(first: 5) {
      id
      user
      oldValue
      newValue
      timestamp
      blockNumber
      transactionHash
    }
  }
`
const url = 'https://api.studio.thegraph.com/query/119724/blockchain-trasaction/version/latest'
const headers = { Authorization: `Bearer ${process.env.REACT_APP_SUBGRAPH_API_KEY}` }

function App() {
  const { data, status } = useQuery({
    queryKey: ['data'],
    async queryFn() {
      return await request(url, query, {}, headers)
    }
  })

  if (status === 'pending') {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-red-600 text-lg font-medium">查询 Subgraph 时发生错误</div>
          </div>
        </div>
      </main>
    )
  }

  const valueStoreds = (data as any)?.valueStoreds || []

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">
        <div className="bg-white rounded-lg shadow-lg">
          {/* 标题 */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">区块链交易数据</h1>
            <p className="text-gray-600 mt-1">显示最近的 5 条 ValueStored 事件</p>
          </div>

          {/* 数据列表 */}
          {valueStoreds.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {valueStoreds.map((item: any, index: number) => (
                <div
                  key={item.id || index}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          #{index + 1}
                        </span>
                        <span className="text-sm text-gray-500">ID: {item.id}</span>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          交易哈希
                        </label>
                        <div className="text-sm text-gray-900 font-mono bg-gray-100 px-3 py-2 rounded border">
                          {item.transactionHash}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            区块时间
                          </label>
                          <div className="text-sm text-gray-900 font-mono bg-gray-100 px-3 py-2 rounded border">
                            {dayjs(item.timestamp * 1000).format('YYYY-MM-DD HH:mm:ss')}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            区块高度
                          </label>
                          <div className="text-sm text-gray-900 font-mono bg-gray-100 px-3 py-2 rounded border">
                            {item.blockNumber}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            用户地址
                          </label>
                          <div className="text-sm text-gray-900 font-mono bg-gray-100 px-3 py-2 rounded border">
                            {item.user}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            旧值
                          </label>
                          <div className="text-sm text-gray-900 bg-red-50 px-3 py-2 rounded border border-red-200">
                            {item.oldValue}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            新值
                          </label>
                          <div className="text-sm text-gray-900 bg-green-50 px-3 py-2 rounded border border-green-200">
                            {item.newValue}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <div className="text-gray-500 text-lg">暂无数据</div>
              <p className="text-gray-400 text-sm mt-2">没有找到 ValueStored 事件记录</p>
            </div>
          )}
        </div>

        {/* 底部信息 */}
        <div className="mt-6 text-center text-sm text-gray-500">数据来源：The Graph Subgraph</div>
      </div>
    </main>
  )
}

export default App
