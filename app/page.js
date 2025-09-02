'use client';

import React from 'react';
import { Table } from 'antd';

export default function TablePaginationPage() {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Class',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
    },
  ];

  const dataSource = [
    { key: 1, name: 'Andi', class: '10A', score: 88 },
    { key: 2, name: 'Budi', class: '10B', score: 75 },
    { key: 3, name: 'Citra', class: '10A', score: 92 },
    { key: 4, name: 'Dewi', class: '10C', score: 81 },
    { key: 5, name: 'Eka', class: '10B', score: 69 },
    { key: 6, name: 'Fajar', class: '10A', score: 95 },
    { key: 7, name: 'Gilang', class: '10C', score: 77 },
    { key: 8, name: 'Hana', class: '10B', score: 84 },
    { key: 9, name: 'Indra', class: '10A', score: 90 },
    { key: 10, name: 'Joko', class: '10C', score: 72 },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Student Scores</h1>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}
