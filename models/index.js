const { dynamodb } = require("../utils/aws-helper");
const { v4: uuidv4 } = require("uuid");

const tableName = "Subjects";

const SubjectModel = {
  createSubject: async (data) => {
    const id = uuidv4();
    const params = {
      TableName: tableName,
      Item: {
        id,
        name: data.name,
        type: data.type,
        semester: data.semester,
        faculty: data.faculty,
        image: data.image,
      },
    };

    try {
      await dynamodb.put(params).promise();
      return { id, ...data };
    } catch (error) {}
  },

  getSubjects: async () => {
    const params = {
      TableName: tableName,
    };

    try {
      const subjects = await dynamodb.scan(params).promise();
      return subjects.Items;
    } catch (error) {}
  },

  getOne: async (id) => {
    const params = {
      TableName: tableName,
      KeyConditionExpression: "id = :id",
      ExpressionAttributeValues: {
        ":id": id,
      },
    };

    try {
      const data = await dynamodb.query(params).promise();
      return data.Items[0];
    } catch (error) {}
  },

  deleteOne: async (id, name) => {
    const params = {
      TableName: tableName,
      Key: {
        id,
        name,
      },
    };

    try {
      await dynamodb.delete(params).promise();
    } catch (error) {}
  },

  updateSubject: async (id, data) => {
    const params = {
      TableName: tableName,
      Key: {
        id,
        name: data.name,
      },
      UpdateExpression:
        "set #t = :type, #s = :semester, #f = :faculty, #i = :image",
      ExpressionAttributeNames: {
        "#t": "type",
        "#s": "semester",
        "#f": "faculty",
        "#i": "image",
      },
      ExpressionAttributeValues: {
        ":type": data.type,
        ":semester": data.semester,
        ":faculty": data.faculty,
        ":image": data.image,
      },
      ReturnValues: "ALL_NEW",
    };

    try {
      const updatedSubject = await dynamodb.update(params).promise();
      return updatedSubject.Attributes;
    } catch (error) {}
  },
};

module.exports = SubjectModel;
