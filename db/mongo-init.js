db.createUser(
    {
        user:"admin",
        pwd:"admin",
        roles:[
            {
                role:"root",
                db:"admin"
            }
        ]
    }
);

db = connect("mongodb://localhost/v3parking");
db.adminUser.insert(
    {
        "userId":"admin",
        "password":"admin"
        }
    );
